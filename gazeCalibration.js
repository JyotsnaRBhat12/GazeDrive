// GazeDrive: Real 9-Point Affine Screen Gaze Calibration Engine
// Fits a regularized 2D affine least-squares model directly from MediaPipe Iris
// coordinates (landmarks 468/473) to normalized [0..1] positions inside the EXACT
// Road Video stage box so the live gaze dot tracks accurately where you look.

function solve3x3(A, b) {
  // Gaussian elimination with partial pivoting on a 3x3 linear system
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < 3; col++) {
    let pivot = col;
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    if (Math.abs(M[pivot][col]) < 1e-10) return null;
    if (pivot !== col) [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col];
    for (let c = col; c < 4; c++) M[col][c] /= div;
    for (let r = 0; r < 3; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let c = col; c < 4; c++) M[r][c] -= factor * M[col][c];
    }
  }
  return [M[0][3], M[1][3], M[2][3]];
}

export class GazeCalibrationEngine {
  constructor() {
    this.isCalibrated = false;
    this.currentPointIndex = -1;
    this.samples = [];
    this.calibrationMatrix = {
      // targetX = ax[0] + ax[1]*ix + ax[2]*iy
      // targetY = ay[0] + ay[1]*ix + ay[2]*iy
      ax: [0.5, -10.0, 0.0],
      ay: [0.5, 0.0, 10.0],
      rmsErrorPx: null,
      sampleCount: 0,
    };

    // 9 Calibration points mapped directly inside the Road Video box [0..1]
    this.points = [
      { x: 0.12, y: 0.14, label: 'Top-Left' },
      { x: 0.50, y: 0.14, label: 'Top-Center' },
      { x: 0.88, y: 0.14, label: 'Top-Right' },
      { x: 0.12, y: 0.50, label: 'Mid-Left' },
      { x: 0.50, y: 0.50, label: 'Center' },
      { x: 0.88, y: 0.50, label: 'Mid-Right' },
      { x: 0.12, y: 0.84, label: 'Bottom-Left' },
      { x: 0.50, y: 0.84, label: 'Bottom-Center' },
      { x: 0.88, y: 0.84, label: 'Bottom-Right' },
    ];

    this.loadSavedCalibration();
  }

  loadSavedCalibration() {
    try {
      const saved = localStorage.getItem('gazedrive_9pt_affine_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.ax) && Array.isArray(parsed.ay)) {
          this.calibrationMatrix = parsed;
          this.isCalibrated = true;
        }
      }
    } catch (e) {}
  }

  saveCalibration() {
    try {
      localStorage.setItem('gazedrive_9pt_affine_v2', JSON.stringify(this.calibrationMatrix));
    } catch (e) {}
  }

  startCalibration() {
    this.currentPointIndex = 0;
    this.samples = [];
  }

  getCurrentPoint() {
    if (this.currentPointIndex >= 0 && this.currentPointIndex < this.points.length) {
      return {
        index: this.currentPointIndex,
        total: this.points.length,
        ...this.points[this.currentPointIndex],
      };
    }
    return null;
  }

  recordSample(irisEmaX, irisEmaY) {
    if (this.currentPointIndex < 0 || this.currentPointIndex >= this.points.length) return false;

    const pt = this.points[this.currentPointIndex];
    this.samples.push({
      targetX: pt.x,
      targetY: pt.y,
      irisX: Number.isFinite(irisEmaX) ? irisEmaX : 0,
      irisY: Number.isFinite(irisEmaY) ? irisEmaY : 0,
    });

    this.currentPointIndex++;
    if (this.currentPointIndex >= this.points.length) {
      this.computeMatrix();
      return true;
    }
    return false;
  }

  /**
   * Computes a ridge-regularized 2D affine least-squares fit (automatically learns
   * mirror direction, scale, offset, and slight head tilt!).
   */
  computeMatrix(refW = 960, refH = 540) {
    const n = this.samples.length;
    if (n < 4) return;

    const lambda = 1e-4;
    const XtX = [
      [0, 0, 0],
      [0, lambda, 0],
      [0, 0, lambda],
    ];
    const XtYx = [0, 0, 0];
    const XtYy = [0, 0, 0];

    for (const s of this.samples) {
      const f = [1, s.irisX, s.irisY];
      for (let i = 0; i < 3; i++) {
        XtYx[i] += f[i] * s.targetX;
        XtYy[i] += f[i] * s.targetY;
        for (let j = 0; j < 3; j++) {
          XtX[i][j] += f[i] * f[j];
        }
      }
    }

    const ax = solve3x3(XtX, XtYx) || [0.5, -10.0, 0.0];
    const ay = solve3x3(XtX, XtYy) || [0.5, 0.0, 10.0];

    // Real RMS error in pixels against the actual 9 captured samples
    let sumSq = 0;
    for (const s of this.samples) {
      const predX = ax[0] + ax[1] * s.irisX + ax[2] * s.irisY;
      const predY = ay[0] + ay[1] * s.irisX + ay[2] * s.irisY;
      const ex = (predX - s.targetX) * refW;
      const ey = (predY - s.targetY) * refH;
      sumSq += ex * ex + ey * ey;
    }
    const rmsPx = Math.round(Math.sqrt(sumSq / n) * 10) / 10;

    this.calibrationMatrix = {
      ax,
      ay,
      rmsErrorPx: rmsPx,
      sampleCount: n,
    };

    this.isCalibrated = true;
    this.currentPointIndex = -1;
    this.saveCalibration();
    console.log(`[Gaze Calibration] 9-pt affine fit complete (n=${n}, real RMS=${rmsPx}px):`, { ax, ay });
  }

  /**
   * Maps EMA-smoothed iris coordinate to exact pixels inside the Road Video stage box.
   */
  mapToScreen(irisEmaX, irisEmaY, screenW, screenH) {
    const ix = Number.isFinite(irisEmaX) ? irisEmaX : 0;
    const iy = Number.isFinite(irisEmaY) ? irisEmaY : 0;

    let normX;
    let normY;

    if (this.isCalibrated && Array.isArray(this.calibrationMatrix.ax)) {
      const { ax, ay } = this.calibrationMatrix;
      normX = ax[0] + ax[1] * ix + ax[2] * iy;
      normY = ay[0] + ay[1] * ix + ay[2] * iy;
    } else {
      normX = 0.5 - ix * 10.0;
      normY = 0.5 + iy * 8.5;
    }

    const pxX = Math.round(Math.max(0, Math.min(screenW, normX * screenW)));
    const pxY = Math.round(Math.max(0, Math.min(screenH, normY * screenH)));
    return { x: pxX, y: pxY };
  }

  getStatus() {
    return {
      isCalibrated: this.isCalibrated,
      rmsErrorPx: this.calibrationMatrix.rmsErrorPx,
      sampleCount: this.calibrationMatrix.sampleCount || 0,
    };
  }
}

export const gazeCalibration = new GazeCalibrationEngine();
