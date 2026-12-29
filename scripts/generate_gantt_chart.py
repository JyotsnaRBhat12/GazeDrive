#!/usr/bin/env python3
"""
GazeDrive AI: Compact & Simple Presentation-Ready Gantt Chart
Spans July to October (Each month divided into Weeks 1, 2, 3, 4)
Excludes ESP32 hardware implementation.
"""

import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_PATH = os.path.join(BASE_DIR, "reports", "figures", "gaze_drive_gantt_chart.png")
OUTPUT_PATH_COMPACT = os.path.join(BASE_DIR, "reports", "figures", "gaze_drive_gantt_chart_compact.png")
os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)

plt.rcParams['font.sans-serif'] = ['DejaVu Sans', 'Segoe UI', 'Arial']
plt.rcParams['font.family'] = 'sans-serif'

# Timeline scale: 0 to 16 units
# July:      0.0 to 4.0   (W1=0-1, W2=1-2, W3=2-3, W4=3-4)
# August:    4.0 to 8.0   (W1=4-5, W2=5-6, W3=6-7, W4=7-8)
# September: 8.0 to 12.0  (W1=8-9, W2=9-10, W3=10-11, W4=11-12)
# October:   12.0 to 16.0 (W1=12-13, W2=13-14, W3=14-15, W4=15-16)

TASKS = [
    # --- JULY: Research & Architecture ---
    {
        "phase": "JULY",
        "name": "Literature Survey & Requirement Analysis",
        "start": 0.0, "end": 2.2, "color": "#f97316"
    },
    {
        "phase": "JULY",
        "name": "System Architecture, DFDs & Zeroth Review",
        "start": 2.0, "end": 4.0, "color": "#ea580c"
    },

    # --- AUGUST: In-Cabin Driver Monitoring ---
    {
        "phase": "AUGUST",
        "name": "MediaPipe Iris (478 Landmarks) Tracking",
        "start": 4.0, "end": 6.0, "color": "#10b981"
    },
    {
        "phase": "AUGUST",
        "name": "9-Point Screen Calibration & 3D Head Pose",
        "start": 5.2, "end": 7.2, "color": "#10b981"
    },
    {
        "phase": "AUGUST",
        "name": "Driver Fatigue Analysis (EAR, PERCLOS & Pause)",
        "start": 6.8, "end": 8.0, "color": "#059669"
    },

    # --- SEPTEMBER: 3D Simulation & Hazard Core ---
    {
        "phase": "SEPTEMBER",
        "name": "Three.js Vehicle Dynamics & Infinite Highway",
        "start": 8.0, "end": 10.0, "color": "#8b5cf6"
    },
    {
        "phase": "SEPTEMBER",
        "name": "Offline YOLOv8 Scenario Dataset (scenarios.json)",
        "start": 9.2, "end": 11.0, "color": "#8b5cf6"
    },
    {
        "phase": "SEPTEMBER",
        "name": "Vision Mamba (Vim-SS2D) & 60Hz Gaze Audit",
        "start": 10.5, "end": 12.0, "color": "#7c3aed"
    },

    # --- OCTOBER: Rules, Navigation & Final Evaluation ---
    {
        "phase": "OCTOBER",
        "name": "Traffic Signal & Stop Line Rule Compliance",
        "start": 12.0, "end": 13.5, "color": "#0ea5e9"
    },
    {
        "phase": "OCTOBER",
        "name": "Indian Traffic Rules Viva (30 IRC:67 Signs)",
        "start": 12.8, "end": 14.5, "color": "#0ea5e9"
    },
    {
        "phase": "OCTOBER",
        "name": "Spoken Voice Road Assistant & Dual Scorecard",
        "start": 13.8, "end": 15.2, "color": "#0ea5e9"
    },
    {
        "phase": "OCTOBER",
        "name": "Model Benchmarking, Final Review & Documentation",
        "start": 14.5, "end": 16.0, "color": "#0284c7"
    }
]

def generate_compact_gantt():
    num_tasks = len(TASKS)
    # Compact, high-aspect ratio presentation dimensions (13.5 x 6.8 inches)
    fig, ax = plt.subplots(figsize=(13.5, 6.8), dpi=300)

    fig.patch.set_facecolor('#ffffff')
    ax.set_facecolor('#ffffff')

    months = [
        {"name": "JULY", "start": 0, "end": 4, "bg": "#fff7ed", "border": "#fed7aa"},
        {"name": "AUGUST", "start": 4, "end": 8, "bg": "#f0fdf4", "border": "#bbf7d0"},
        {"name": "SEPTEMBER", "start": 8, "end": 12, "bg": "#faf5ff", "border": "#e9d5ff"},
        {"name": "OCTOBER", "start": 12, "end": 16, "bg": "#f0f9ff", "border": "#bae6fd"}
    ]

    # Draw month background sections
    for m in months:
        ax.axvspan(m["start"], m["end"], ymin=0, ymax=1, facecolor=m["bg"], alpha=0.45, zorder=0)
        ax.axvline(m["start"], color='#94a3b8', linewidth=1.2, linestyle='-', zorder=1)

    ax.axvline(16, color='#94a3b8', linewidth=1.2, linestyle='-', zorder=1)

    # Draw week grid lines (1, 2, 3, 4 within each month)
    for w in range(1, 16):
        if w % 4 != 0:
            ax.axvline(w, color='#e2e8f0', linewidth=0.8, linestyle=':', zorder=1)

    y_positions = np.arange(num_tasks)[::-1]
    bar_height = 0.52

    # Draw horizontal guide rows
    for y in y_positions:
        ax.axhline(y, color='#f1f5f9', linewidth=0.8, zorder=1)

    # Plot Gantt bars
    for i, task in enumerate(TASKS):
        y = y_positions[i]
        start = task["start"]
        duration = task["end"] - task["start"]

        # Bar shadow for clean depth
        shadow = patches.FancyBboxPatch(
            (start + 0.04, y - bar_height/2 - 0.03),
            duration, bar_height,
            boxstyle="round,pad=0.04,rounding_size=0.15",
            facecolor='#64748b', alpha=0.12, zorder=2
        )
        ax.add_patch(shadow)

        # Main Task Bar
        bar = patches.FancyBboxPatch(
            (start, y - bar_height/2),
            duration, bar_height,
            boxstyle="round,pad=0.04,rounding_size=0.15",
            facecolor=task["color"], edgecolor='none', zorder=3
        )
        ax.add_patch(bar)

    # Y-axis task labels
    ax.set_ylim(-0.8, num_tasks - 0.2)
    ax.set_yticks(y_positions)
    task_labels = [f"  {t['name']}" for t in TASKS]
    ax.set_yticklabels(task_labels, fontsize=10.5, fontweight='600', color='#0f172a')

    # Bottom X-axis: Week 1, 2, 3, 4 per month
    ax.set_xlim(0, 16)
    week_ticks = np.arange(0.5, 16.5, 1.0)
    # Repeats W1, W2, W3, W4 across the 4 months!
    week_labels = ["W1", "W2", "W3", "W4"] * 4
    ax.set_xticks(week_ticks)
    ax.set_xticklabels(week_labels, fontsize=9.5, fontweight='700', color='#475569')

    # Top Month Headers
    ax_top = ax.twiny()
    ax_top.set_xlim(0, 16)
    month_midpoints = [2, 6, 10, 14]
    month_names = ["JULY", "AUGUST", "SEPTEMBER", "OCTOBER"]
    ax_top.set_xticks(month_midpoints)
    ax_top.set_xticklabels(month_names, fontsize=12, fontweight='bold', color='#0f172a')
    ax_top.tick_params(axis='x', length=0, pad=8)

    # Borders
    for spine in ['top', 'right', 'left', 'bottom']:
        ax.spines[spine].set_color('#cbd5e1')
        ax_top.spines[spine].set_color('#cbd5e1')

    # Title & Legend
    plt.title("GazeDrive AI: Project Implementation Timeline",
              fontsize=14, fontweight='bold', color='#0f172a', pad=32, loc='center')

    legend_patches = [
        patches.Patch(color='#f97316', label='July: Research & Architecture'),
        patches.Patch(color='#10b981', label='August: In-Cabin Biometrics'),
        patches.Patch(color='#8b5cf6', label='September: 3D Sim & Hazard Core'),
        patches.Patch(color='#0ea5e9', label='October: Rules, Voice & Report'),
    ]
    ax.legend(handles=legend_patches, loc='lower center', bbox_to_anchor=(0.5, -0.15),
              ncol=4, frameon=True, facecolor='#ffffff', edgecolor='#cbd5e1', fontsize=9.5)

    plt.tight_layout()
    # Save both to primary and compact paths
    plt.savefig(OUTPUT_PATH, dpi=300, bbox_inches='tight')
    plt.savefig(OUTPUT_PATH_COMPACT, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"[Success] Compact Gantt chart generated at:\n - {OUTPUT_PATH}\n - {OUTPUT_PATH_COMPACT}")

if __name__ == "__main__":
    generate_compact_gantt()
