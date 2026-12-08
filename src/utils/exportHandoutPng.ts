import { CASTLE_ROOMS } from '../data/themes';
import type { FlattenedLesson } from '../types/curriculum';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        const rest = [current, ...words.slice(i + 1)].join(' ');
        let trimmed = rest;
        while (trimmed.length > 3 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
          trimmed = trimmed.slice(0, -1).trimEnd();
        }
        lines.push(trimmed === rest ? rest : `${trimmed}…`);
        return lines;
      }
    }
  }
  lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function exportBlackboardHandoutPng(
  lesson: FlattenedLesson,
  professorName: string
): Promise<boolean> {
  try {
    const width = 1600;
    const height = 1060;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    // Deep slate chalkboard background with subtle candlelit warmth
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#181c1a');
    bgGrad.addColorStop(0.55, '#131614');
    bgGrad.addColorStop(1, '#101211');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const lampGlow = ctx.createRadialGradient(width * 0.18, 90, 20, width * 0.18, 90, 740);
    lampGlow.addColorStop(0, 'rgba(214, 175, 102, 0.11)');
    lampGlow.addColorStop(1, 'rgba(214, 175, 102, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, width, height);

    // Subtle chalk-dust texture
    ctx.fillStyle = 'rgba(244, 238, 224, 0.02)';
    for (let i = 0; i < 420; i++) {
      const x = ((i * 7919) % 1540) + 30;
      const y = ((i * 6271) % 1000) + 30;
      ctx.fillRect(x, y, 2, 1.5);
    }

    // Outer & inner gilded brass double border
    ctx.strokeStyle = 'rgba(214, 175, 102, 0.56)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 20);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(214, 175, 102, 0.22)';
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, 40, 40, width - 80, height - 80, 14);
    ctx.stroke();

    // STRICTLY Hogwarts Crest (/crests/hogwarts.jpg) on every handout
    const crestImg = await loadImage('/crests/hogwarts.jpg');
    const crestX = 82;
    const crestY = 74;
    const crestSize = 90;

    ctx.save();
    ctx.beginPath();
    ctx.arc(crestX + crestSize / 2, crestY + crestSize / 2, crestSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (crestImg) {
      ctx.drawImage(crestImg, crestX, crestY, crestSize, crestSize);
    } else {
      ctx.fillStyle = '#241e18';
      ctx.fillRect(crestX, crestY, crestSize, crestSize);
      ctx.fillStyle = '#e5bd6c';
      ctx.font = 'bold 42px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('H', crestX + crestSize / 2, crestY + crestSize / 2 + 2);
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(229, 189, 108, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(crestX + crestSize / 2, crestY + crestSize / 2, crestSize / 2 + 2, 0, Math.PI * 2);
    ctx.stroke();

    // Header school & classroom metadata
    const room = CASTLE_ROOMS[lesson.subjectId];
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#d9b56e';
    ctx.font = '600 18px Georgia, serif';
    ctx.fillText('HOGWARTS SCHOOL OF WITCHCRAFT & WIZARDRY', 196, 104);

    ctx.fillStyle = 'rgba(239, 235, 227, 0.78)';
    ctx.font = '500 21px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(`${lesson.subjectName}  ·  ${lesson.yearLabel}  ·  ${room.wing}`, 196, 142);

    // Lesson Title & Canon Anchor
    ctx.fillStyle = '#f5efe4';
    ctx.font = 'bold 44px Georgia, "Times New Roman", serif';
    const titleLines = wrapLines(ctx, lesson.title, width - 168, 2);
    let yCursor = 224;
    for (const line of titleLines) {
      ctx.fillText(line, 82, yCursor);
      yCursor += 54;
    }

    // Gold vertical bar beside Canon epigraph
    ctx.font = 'italic 22px Georgia, serif';
    const canonLines = wrapLines(ctx, lesson.canon, width - 200, 2);
    if (canonLines.length > 0) {
      ctx.fillStyle = 'rgba(214, 175, 102, 0.65)';
      ctx.fillRect(84, yCursor - 18, 4, canonLines.length * 30 + 6);
      ctx.fillStyle = 'rgba(232, 224, 210, 0.8)';
      for (const cLine of canonLines) {
        ctx.fillText(cLine, 102, yCursor + 4);
        yCursor += 30;
      }
    }

    // Subtle divider line
    const bodyTop = Math.max(yCursor + 24, 344);
    ctx.strokeStyle = 'rgba(214, 175, 102, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(82, bodyTop);
    ctx.lineTo(width - 82, bodyTop);
    ctx.stroke();

    // Two-column layout
    const leftX = 82;
    const colGap = 56;
    const colWidth = (width - 164 - colGap) / 2;
    const rightX = leftX + colWidth + colGap;

    // Left Column: Core Study Points
    let leftY = bodyTop + 42;
    ctx.fillStyle = '#d9b56e';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('I. CORE STUDY POINTS', leftX, leftY);
    leftY += 34;

    const points = lesson.core.points.slice(0, 4);
    if (points.length === 0) {
      ctx.fillStyle = 'rgba(236, 230, 218, 0.65)';
      ctx.font = 'italic 18px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('Notes in progress.', leftX, leftY);
    } else {
      for (let i = 0; i < points.length; i++) {
        if (leftY > 775) break;
        const pt = points[i];
        ctx.fillStyle = '#f2ece1';
        ctx.font = '600 20px "Segoe UI", system-ui, sans-serif';
        const headText = pt.heading.trim() || `Study Point ${i + 1}`;
        const headLines = wrapLines(ctx, `${i + 1}. ${headText}`, colWidth - 10, 1);
        if (headLines[0]) {
          ctx.fillText(headLines[0], leftX, leftY);
          leftY += 26;
        }

        ctx.fillStyle = 'rgba(236, 230, 218, 0.78)';
        ctx.font = '400 18px "Segoe UI", system-ui, sans-serif';
        const detailLines = wrapLines(ctx, pt.detail, colWidth - 22, 2);
        for (const dl of detailLines) {
          ctx.fillText(dl, leftX + 20, leftY);
          leftY += 24;
        }
        leftY += 16;
      }
    }

    // Right Column: Practical Focus + Key Takeaway
    let rightY = bodyTop + 42;
    ctx.fillStyle = '#d9b56e';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('II. PRACTICAL FOCUS', rightX, rightY);
    rightY += 34;

    ctx.fillStyle = '#f2ece1';
    ctx.font = '600 21px "Segoe UI", system-ui, sans-serif';
    const pracHeading = lesson.practice.activityTitle.trim() || 'Practical Activity';
    const pracTitleLines = wrapLines(ctx, pracHeading, colWidth, 2);
    for (const pl of pracTitleLines) {
      ctx.fillText(pl, rightX, rightY);
      rightY += 28;
    }
    rightY += 4;

    ctx.fillStyle = 'rgba(236, 230, 218, 0.8)';
    ctx.font = '400 18px "Segoe UI", system-ui, sans-serif';
    const pracSetupLines = wrapLines(
      ctx,
      lesson.practice.setup.trim() || 'Practical instructions in progress.',
      colWidth,
      4
    );
    for (const sl of pracSetupLines) {
      ctx.fillText(sl, rightX, rightY);
      rightY += 25;
    }

    rightY += 28;
    ctx.fillStyle = '#d9b56e';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('III. KEY TAKEAWAY', rightX, rightY);
    rightY += 32;

    ctx.fillStyle = 'rgba(244, 238, 224, 0.9)';
    ctx.font = 'italic 20px Georgia, serif';
    const takeawayText = lesson.closing.takeaway.trim()
      ? `“${lesson.closing.takeaway.trim()}”`
      : 'Lesson summary in progress.';
    const takeawayLines = wrapLines(ctx, takeawayText, colWidth, 4);
    for (const tl of takeawayLines) {
      ctx.fillText(tl, rightX, rightY);
      rightY += 28;
    }

    // Highlighted Homework Box along the bottom
    const hwBoxY = 812;
    const hwBoxH = 148;
    ctx.fillStyle = 'rgba(214, 175, 102, 0.08)';
    drawRoundedRect(ctx, 82, hwBoxY, width - 164, hwBoxH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(214, 175, 102, 0.42)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 82, hwBoxY, width - 164, hwBoxH, 14);
    ctx.stroke();

    ctx.fillStyle = '#e5bd6c';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText('ASSIGNED HOMEWORK', 110, hwBoxY + 38);

    ctx.fillStyle = '#f5efe4';
    ctx.font = '400 21px "Segoe UI", system-ui, sans-serif';
    const hwLines = wrapLines(
      ctx,
      lesson.closing.homework.trim() || 'No homework assigned.',
      width - 220,
      3
    );
    let hwY = hwBoxY + 72;
    for (const hl of hwLines) {
      ctx.fillText(hl, 110, hwY);
      hwY += 28;
    }

    // Footer signature
    ctx.fillStyle = 'rgba(229, 220, 204, 0.56)';
    ctx.font = '500 17px "Segoe UI", system-ui, sans-serif';
    const profText = professorName.trim() ? `Assigned by ${professorName.trim()}` : 'Hogwarts Faculty Noticeboard';
    ctx.fillText(profText, 82, height - 52);

    ctx.textAlign = 'right';
    ctx.fillText('Hogwarts Curriculum Handout', width - 82, height - 52);

    const fileSlug =
      lesson.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 48) || lesson.id;

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    const url = blob ? URL.createObjectURL(blob) : canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `hogwarts-handout-${fileSlug}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (blob) URL.revokeObjectURL(url);
    return true;
  } catch {
    return false;
  }
}
