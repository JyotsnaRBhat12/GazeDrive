#!/usr/bin/env python3
"""
GazeDrive AI: Phase 2 (Final Phase) Project Timeline Infographic
Matches the clean flat multi-column visual style of the Phase 1 timeline slide.
Spans December to February (W1 - W4 per month) at 300 DPI.
"""

import os
import textwrap
import matplotlib.pyplot as plt
import matplotlib.patches as patches

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_PATH = os.path.join(BASE_DIR, "reports", "figures", "gazedrive_phase2_timeline.png")
os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)

plt.rcParams["font.sans-serif"] = ["DejaVu Sans", "Segoe UI", "Arial"]
plt.rcParams["font.family"] = "sans-serif"

PHASES = [
    {
        "phase": "Phase 7",
        "title": "Dataset & Model\nTraining",
        "bullets": [
            "Curate IDD/BDD100K road hazard & DR(eye)VE/DADA-2000 gaze subsets",
            "Fine-tune YOLOv8 baseline detector on target hazard classes",
            "Build & train PyTorch Vision Mamba (SS2D) gaze-fusion head",
            "Export ONNX weights & log training/validation curves",
        ],
        "timeline": "Dec W1 – Dec W3",
        "status": "Planned",
        "status_sub": "(Next Step)",
        "card_bg": "#f5f9ff",
        "header_bg": "#dcebff",
        "accent": "#2563eb",
        "dot": "#2563eb",
        "pill_bg": "#dbeafe",
        "pill_text": "#1e3a8a",
    },
    {
        "phase": "Phase 8",
        "title": "CARLA Integration\n& Benchmarking",
        "bullets": [
            "Deploy CARLA 0.9.15 & connect carla_bridge.py WebSocket stream",
            "Script repeatable hazard scenarios (Noon / Wet / Rain weather)",
            "Auto-log ground-truth boxes, TTC & collisions from CARLA API",
            "Compare YOLOv8 vs. Tracking vs. YOLOv8 + Vim-SS2D",
        ],
        "timeline": "Dec W4 – Jan W2",
        "status": "Planned",
        "status_sub": "(Bridge Ready)",
        "card_bg": "#f2fbfa",
        "header_bg": "#d5f2ef",
        "accent": "#0d9488",
        "dot": "#0d9488",
        "pill_bg": "#ccfbf1",
        "pill_text": "#115e59",
    },
    {
        "phase": "Phase 9",
        "title": "ESP32 Haptic\nHardware Module",
        "bullets": [
            "Assemble ESP32 + ERM/LRA vibration motor & driver circuit",
            "Flash 115200-baud firmware for Web Serial VIB:ALERT commands",
            "Link real haptic pulses to hazards, stop lines & eye-closure",
            "Calibrate trigger latency, pulse intensity & USB reliability",
        ],
        "timeline": "Jan W1 – Jan W3",
        "status": "In Progress",
        "status_sub": "(Driver Ready)",
        "card_bg": "#f3fbf5",
        "header_bg": "#d9f3df",
        "accent": "#16a34a",
        "dot": "#16a34a",
        "pill_bg": "#dcfce7",
        "pill_text": "#166534",
    },
    {
        "phase": "Phase 10",
        "title": "User Study &\nEvaluation Metrics",
        "bullets": [
            "Run A/B trials (15–20 drivers): Visual-only vs. Visual + Haptic",
            "Measure real mAP, Precision, Recall, F1, FAR/min, TTC & FPS",
            "Evaluate gaze RMS error, fixation latency & dwell time",
            "Perform Sim-to-Real study (CARLA vs. real dashcam clips)",
        ],
        "timeline": "Jan W3 – Feb W1",
        "status": "Planned",
        "status_sub": "(Metrics Defined)",
        "card_bg": "#fffaf0",
        "header_bg": "#feefc7",
        "accent": "#d97706",
        "dot": "#d97706",
        "pill_bg": "#fef3c7",
        "pill_text": "#92400e",
    },
    {
        "phase": "Phase 11",
        "title": "Publication &\nFinal Submission",
        "bullets": [
            "Draft IEEE/Springer paper (ablation, user study & limitations)",
            "Generate final high-DPI tables, PR/ROC & TTC figures",
            "Record CARLA + ESP32 demo & finalize GitHub release",
            "Internal review, revisions, thesis report & submission",
        ],
        "timeline": "Feb W2 – Feb W4",
        "status": "Planned",
        "status_sub": "(Final Phase)",
        "card_bg": "#f8f5ff",
        "header_bg": "#e9e0ff",
        "accent": "#7c3aed",
        "dot": "#7c3aed",
        "pill_bg": "#ede9fe",
        "pill_text": "#5b21b6",
    },
]


def draw_timeline():
    fig, ax = plt.subplots(figsize=(16.5, 6.9), dpi=300)
    fig.patch.set_facecolor("#ffffff")
    ax.set_facecolor("#ffffff")

    ax.set_xlim(0, 100)
    ax.set_ylim(0, 44)
    ax.axis("off")

    # Main Title & Subtitle
    ax.text(
        50,
        41.7,
        "GazeDrive AI — Phase 2 (Final Phase) Implementation Timeline",
        ha="center",
        va="center",
        fontsize=18,
        fontweight="bold",
        color="#0f172a",
    )
    ax.text(
        50,
        39.55,
        "December – February  ·  Weeks W1–W4 per Month  ·  Model Training, CARLA Simulation, ESP32 Haptics & Publication",
        ha="center",
        va="center",
        fontsize=10.2,
        color="#475569",
    )

    n = len(PHASES)
    left_margin = 2.0
    right_margin = 2.0
    gap = 1.65
    card_w = (100.0 - left_margin - right_margin - gap * (n - 1)) / n

    card_y = 10.2
    card_h = 27.6
    header_h = 6.4
    footer_h = 2.6

    # Horizontal timeline bar beneath cards
    line_y = 7.45
    ax.plot(
        [left_margin + card_w / 2, 100 - right_margin - card_w / 2],
        [line_y, line_y],
        color="#94a3b8",
        linewidth=2.4,
        zorder=1,
    )

    for i, p in enumerate(PHASES):
        x = left_margin + i * (card_w + gap)
        cx = x + card_w / 2

        # Outer card with soft border
        card = patches.FancyBboxPatch(
            (x, card_y),
            card_w,
            card_h,
            boxstyle="round,pad=0.0,rounding_size=0.65",
            facecolor=p["card_bg"],
            edgecolor="#cbd5e1",
            linewidth=1.1,
            zorder=2,
        )
        ax.add_patch(card)

        # Header band
        header = patches.FancyBboxPatch(
            (x, card_y + card_h - header_h),
            card_w,
            header_h,
            boxstyle="round,pad=0.0,rounding_size=0.65",
            facecolor=p["header_bg"],
            edgecolor="none",
            zorder=3,
        )
        ax.add_patch(header)

        # Square off bottom edge of header band
        header_sq = patches.Rectangle(
            (x, card_y + card_h - header_h),
            card_w,
            1.4,
            facecolor=p["header_bg"],
            edgecolor="none",
            zorder=3,
        )
        ax.add_patch(header_sq)

        # Accent top strip
        top_strip = patches.Rectangle(
            (x + 0.35, card_y + card_h - 0.38),
            card_w - 0.70,
            0.38,
            facecolor=p["accent"],
            edgecolor="none",
            zorder=4,
        )
        ax.add_patch(top_strip)

        # Phase label & title
        ax.text(
            cx,
            card_y + card_h - 1.65,
            p["phase"],
            ha="center",
            va="center",
            fontsize=11.0,
            fontweight="bold",
            color=p["accent"],
            zorder=5,
        )
        ax.text(
            cx,
            card_y + card_h - 4.15,
            p["title"],
            ha="center",
            va="center",
            fontsize=10.8,
            fontweight="bold",
            color="#0f172a",
            linespacing=1.22,
            zorder=5,
        )

        # Bullet items with clean wrapping & generous spacing above footer line
        bullet_y = card_y + card_h - header_h - 1.25
        for b in p["bullets"]:
            wrapped = textwrap.wrap(b, width=29)
            # Bullet dot
            ax.text(
                x + 0.85,
                bullet_y,
                "•",
                ha="left",
                va="top",
                fontsize=9.6,
                fontweight="bold",
                color=p["accent"],
                zorder=5,
            )
            ax.text(
                x + 1.65,
                bullet_y,
                "\n".join(wrapped),
                ha="left",
                va="top",
                fontsize=8.15,
                color="#1e293b",
                linespacing=1.22,
                zorder=5,
            )
            bullet_y -= 1.08 * len(wrapped) + 0.68

        # Divider above footer timeline label
        ax.plot(
            [x + 0.8, x + card_w - 0.8],
            [card_y + footer_h, card_y + footer_h],
            color="#cbd5e1",
            linewidth=0.8,
            zorder=4,
        )

        # Month / Week label inside card footer
        ax.text(
            cx,
            card_y + footer_h / 2,
            p["timeline"],
            ha="center",
            va="center",
            fontsize=9.6,
            fontweight="bold",
            color="#0f172a",
            zorder=5,
        )

        # Connecting arrow between cards
        if i < n - 1:
            ax.annotate(
                "",
                xy=(x + card_w + gap - 0.12, card_y + card_h / 2 - 1.0),
                xytext=(x + card_w + 0.12, card_y + card_h / 2 - 1.0),
                arrowprops=dict(arrowstyle="-|>", color="#475569", lw=1.6, mutation_scale=13),
                zorder=6,
            )

        # Vertical tick down to dot
        ax.plot([cx, cx], [card_y, line_y + 0.7], color="#94a3b8", linewidth=1.2, zorder=2)

        # Milestone dot
        dot = patches.Circle(
            (cx, line_y),
            radius=0.88,
            facecolor=p["dot"],
            edgecolor="#ffffff",
            linewidth=2.0,
            zorder=5,
        )
        ax.add_patch(dot)

        # Status pill box below dot
        pill_w = card_w * 0.74
        pill_h = 3.6
        pill_x = cx - pill_w / 2
        pill_y = 2.0
        pill = patches.FancyBboxPatch(
            (pill_x, pill_y),
            pill_w,
            pill_h,
            boxstyle="round,pad=0.0,rounding_size=0.6",
            facecolor=p["pill_bg"],
            edgecolor=p["accent"],
            linewidth=1.0,
            zorder=3,
        )
        ax.add_patch(pill)
        ax.text(
            cx,
            pill_y + 2.25,
            p["status"],
            ha="center",
            va="center",
            fontsize=9.2,
            fontweight="bold",
            color=p["pill_text"],
            zorder=5,
        )
        ax.text(
            cx,
            pill_y + 1.0,
            p["status_sub"],
            ha="center",
            va="center",
            fontsize=7.9,
            color=p["pill_text"],
            zorder=5,
        )

    # Subtle bottom footer note
    ax.text(
        50,
        0.75,
        "Pipeline: IDD / BDD100K + DR(eye)VE / DADA-2000  →  YOLOv8 vs. Tracking vs. Vim-SS2D  →  CARLA 0.9.15 & ESP32 User Study  →  Peer-Reviewed Paper",
        ha="center",
        va="center",
        fontsize=8.2,
        color="#64748b",
    )

    plt.subplots_adjust(left=0.01, right=0.99, top=0.98, bottom=0.02)
    plt.savefig(OUTPUT_PATH, dpi=300, facecolor="#ffffff")
    plt.close()
    print(f"[Success] Saved Phase 2 timeline image to: {OUTPUT_PATH}")


if __name__ == "__main__":
    draw_timeline()
