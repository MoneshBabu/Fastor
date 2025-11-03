import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header.jsx";
import { fetchRestaurantById } from "../api/apiService.js";

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [status, setStatus] = useState("loading");

  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // Draggable logo position
  const [logoPos, setLogoPos] = useState({ x: 0, y: 0 });
  const [logoSize, setLogoSize] = useState(120);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const restaurantImgRef = useRef(null);
  const logoImgRef = useRef(null);

  // Load data
  useEffect(() => {
    setStatus("loading");
    fetchRestaurantById(id)
      .then((res) => {
        setRestaurant(res.data);
        setStatus("success");
      })
      .catch(() => {
        setStatus("error");
      });
  }, [id]);

  // Draw routine
  const drawImages = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !restaurantImgRef.current || !logoImgRef.current) return;

    const ctx = canvas.getContext("2d");
    const cw = canvas.width;
    const ch = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, cw, ch);

    // Draw restaurant image, cover behavior
    const img = restaurantImgRef.current;
    const imgRatio = img.width / img.height;
    const canvasRatio = cw / ch;

    let drawW, drawH, dx, dy;
    if (imgRatio > canvasRatio) {
      // image is wider → fit height
      drawH = ch;
      drawW = imgRatio * drawH;
      dx = (cw - drawW) / 2;
      dy = 0;
    } else {
      // image is taller → fit width
      drawW = cw;
      drawH = drawW / imgRatio;
      dx = 0;
      dy = (ch - drawH) / 2;
    }
    ctx.drawImage(img, dx, dy, drawW, drawH);

    // Draw logo
    const logo = logoImgRef.current;
    if (logo.complete && logo.naturalWidth > 0) {
      ctx.drawImage(logo, logoPos.x, logoPos.y, logoSize, logoSize);
      // Optional subtle border around logo for visibility
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth = 2;
      ctx.strokeRect(logoPos.x, logoPos.y, logoSize, logoSize);
    }
  }, [logoPos, logoSize]);

  // Setup images and initial positions
  useEffect(() => {
    if (!restaurant) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;

    // Set canvas size responsive to container width
    const width = Math.min(1000, container.clientWidth);
    const height = Math.round(width * 0.7);
    canvas.width = width;
    canvas.height = height;

    const restaurantImg = new Image();
    restaurantImg.crossOrigin = "anonymous";
    restaurantImg.src = restaurant.imageURL;
    restaurantImgRef.current = restaurantImg;

    const logoImg = new Image();
    logoImg.src = "/fastor-logo.png"; // Place the file in /public
    logoImgRef.current = logoImg;

    restaurantImg.onload = () => {
      logoImg.onload = () => {
        // Center the logo initially
        const initialSize = Math.round(Math.max(80, Math.min(width, height) * 0.12));
        setLogoSize(initialSize);
        setLogoPos({ x: (canvas.width - initialSize) / 2, y: (canvas.height - initialSize) / 2 });
        drawImages();
      };
      // Fallback draw if logo missing
      logoImg.onerror = () => {
        setLogoSize(0);
        setLogoPos({ x: 0, y: 0 });
        drawImages();
      };
    };
  }, [restaurant, drawImages]);

  // Redraw on window resize
  useEffect(() => {
    const handleResize = () => {
      if (!restaurant) return;
      const canvas = canvasRef.current;
      const container = containerRef.current;
      const width = Math.min(1000, container.clientWidth);
      const height = Math.round(width * 0.7);
      const prevW = canvas.width;
      const prevH = canvas.height;

      // Keep logo ratio position on resize
      const relX = prevW ? logoPos.x / prevW : 0.5;
      const relY = prevH ? logoPos.y / prevH : 0.5;
      const relSize = prevW && prevH ? logoSize / Math.min(prevW, prevH) : 0.12;

      canvas.width = width;
      canvas.height = height;

      setLogoPos({ x: relX * width, y: relY * height });
      setLogoSize(Math.round(relSize * Math.min(width, height)));

      // Delay draw until state updates applied
      setTimeout(drawImages, 0);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [restaurant, logoPos, logoSize, drawImages]);

  // Redraw whenever logo changes
  useEffect(() => {
    drawImages();
  }, [drawImages]);

  // Pointer events for drag (mouse + touch)
  const isInLogoBounds = (x, y) => {
    return x >= logoPos.x && x <= logoPos.x + logoSize && y >= logoPos.y && y <= logoPos.y + logoSize;
  };

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const toCanvasCoords = (clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width;
    const scaleY = canvasRef.current.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const { x, y } = toCanvasCoords(clientX, clientY);

    if (isInLogoBounds(x, y)) {
      setIsDragging(true);
      setDragOffset({ x: x - logoPos.x, y: y - logoPos.y });
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const { x, y } = toCanvasCoords(clientX, clientY);

    const nx = clamp(x - dragOffset.x, 0, canvasRef.current.width - logoSize);
    const ny = clamp(y - dragOffset.y, 0, canvasRef.current.height - logoSize);

    setLogoPos({ x: nx, y: ny });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!navigator.share) {
      alert("Web Share API is not supported in this browser.");
      return;
    }
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 0.95));
      if (!blob) throw new Error("Failed to export image");
      const file = new File([blob], `Fastor-${restaurant?.name || "Restaurant"}.png`, {
        type: "image/png"
      });
      await navigator.share({
        files: [file],
        title: `Check out ${restaurant?.name}`,
        text: "I superimposed the Fastor logo using the app."
      });
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-dvh flex flex-col">
        <Header title="Loading..." back />
        <main className="flex-1">
          <div className="mx-auto max-w-5xl px-4 py-6 text-gray-600">Loading...</div>
        </main>
      </div>
    );
  }

  if (status === "error" || !restaurant) {
    return (
      <div className="min-h-dvh flex flex-col">
        <Header title="Restaurant" back />
        <main className="flex-1">
          <div className="mx-auto max-w-5xl px-4 py-6">
            <p className="text-red-600 mb-4">Failed to load restaurant.</p>
            <button
              onClick={() => navigate("/list")}
              className="rounded-lg bg-brand text-white px-4 py-2"
            >
              Back to list
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <Header title={restaurant.name} back />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <div ref={containerRef} className="w-full">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-gray-600">
                Drag the logo to reposition. Size:
                <input
                  type="range"
                  min="60"
                  max="220"
                  value={logoSize}
                  onChange={(e) => setLogoSize(parseInt(e.target.value, 10))}
                  className="ml-2 align-middle"
                />
              </div>
              <button
                onClick={handleShare}
                className="rounded-lg bg-brand text-white px-4 py-2 hover:bg-brand-dark transition"
              >
                Share Image
              </button>
            </div>

            <div
              className="relative select-none touch-none"
              onMouseDown={handlePointerDown}
              onMouseMove={handlePointerMove}
              onMouseUp={handlePointerUp}
              onMouseLeave={handlePointerUp}
              onTouchStart={handlePointerDown}
              onTouchMove={handlePointerMove}
              onTouchEnd={handlePointerUp}
            >
              <canvas
                ref={canvasRef}
                className={`w-full rounded-xl border ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
                aria-label="Restaurant image with Fastor logo"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
