import { useEffect, useRef } from "react";
import { LineAlg, RasterRenderer } from "../lib/raster/RasterRender.ts";

interface CanvasSceneProps {
    lineAlg: LineAlg;
}

export default function CanvasScene({ lineAlg }: CanvasSceneProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rendererRef = useRef<RasterRenderer | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    
    useEffect(() => 
    {
        if (rendererRef.current) 
        {
            rendererRef.current.setLineAlgorithm(lineAlg);
        }
    }, [lineAlg]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const renderer = new RasterRenderer(canvas);
        renderer.setLineAlgorithm(lineAlg);
        rendererRef.current = renderer;

        const ro = new ResizeObserver(() => {
            renderer.resize();
        });

        if (containerRef.current) {
            ro.observe(containerRef.current);
        } else {
            ro.observe(canvas);
        }

        let rafId: number;

        const frame = () => {
            const r = rendererRef.current;
            if (r) {
                r.beginFrame(true); // Очистка буфера
                
                const blueSquare = [
                    { x: 50, y: 50 },
                    { x: 250, y: 50 },
                    { x: 250, y: 250 },
                    { x: 50, y: 250 }
                ];
                const blue = { r: 0, g: 100, b: 255, a: 255 };
                r.fillPolygon(blueSquare, blue);
                
                const redTransparent = { r: 255, g: 0, b: 0, a: 150 };
                r.fillCircle(250, 250, 80, redTransparent);
                
                const greenLinePoints = [
                    { x: 300, y: 100 },
                    { x: 400, y: 300 },
                    { x: 600, y: 150 },
                    { x: 700, y: 400 }
                ];
                const green = { r: 0, g: 255, b: 100, a: 255 };
                r.strokePolygon(greenLinePoints, green, 10);
                
                const black = { r: 0, g: 0, b: 0, a: 255 };
                r.drawLine(50, 400, 300, 550, black);
                

                r.commit(); // Вывод на экран
            }
            rafId = requestAnimationFrame(frame);
        };

        rafId = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(rafId);
            ro.disconnect();
            if (rendererRef.current) {
                rendererRef.current.dispose();
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            style={{
                width: '100%',
                height: '100%',
                display: 'block',
                background: '#000' // Черный фон, чтобы видеть прозрачность
            }}
        >
            <canvas
                ref={canvasRef}
                style={{
                    display: 'block',
                    width: '100%',
                    height: '100%'
                }}
            />
        </div>
    );
}