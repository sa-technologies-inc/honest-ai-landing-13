
import React, { useRef } from 'react';

const DownloadLogo = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const downloadPNG = () => {
    const svg = svgRef.current;
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.width * 4; // increase resolution
      canvas.height = image.height * 4;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.scale(4, 4);
      ctx.drawImage(image, 0, 0);

      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'honestAI_logo.png';
        a.click();
        URL.revokeObjectURL(a.href);
      }, 'image/png');
    };
    image.onerror = () => URL.revokeObjectURL(url);
    image.src = url;
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-6">
      <svg
        ref={svgRef}
        width={200}
        height={50}
        viewBox="0 0 290 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="select-none"
      >
        <text
          x="0"
          y="40"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="700"
          fontSize="40"
          fill="hsl(222, 83%, 53%)" /* default primary color for honest */
          style={{letterSpacing: '-0.05em'}}
        >
          honest
        </text>
        <text
          x="175"
          y="40"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="700"
          fontSize="40"
          fill="hsl(221, 83%, 53%)" /* primary color from CSS variables */
        >
          AI
        </text>
      </svg>
      <button
        onClick={downloadPNG}
        className="rounded bg-primary px-4 py-2 text-primary-foreground font-semibold hover:bg-primary/90 transition"
      >
        Download Logo PNG
      </button>
    </div>
  );
};

export default DownloadLogo;

