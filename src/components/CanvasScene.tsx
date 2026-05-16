import { useEffect, useRef } from "react";
import { LineAlg, RasterRenderer } from "../lib/raster/RasterRender";
import { Rect } from "../lib/shape/subClasses/Rect";
import { Line } from "../lib/shape/subClasses/Line";
import { Oval } from "../lib/shape/subClasses/Oval";
import { Triangle } from "../lib/shape/subClasses/Triangle";
import { QuadraticBezier } from "../lib/shape/subClasses/QuadraticBezier";
import { CubicBezier } from "../lib/shape/subClasses/CubicBezier";
import { PathBezier } from "../lib/shape/subClasses/PathBezier";

interface CanvasSceneProps {
    lineAlg: LineAlg;
}

export default function CanvasScene({ lineAlg }: CanvasSceneProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rendererRef = useRef<RasterRenderer | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    // Храним фигуры в рефе, чтобы не пересоздавать их при каждом рендере React
    const shapesRef = useRef<any[]>([]);

    // Инициализация фигур (выполняется один раз при монтировании)
    useEffect(() => {
        // --- Существующие фигуры ---
        const rect = new Rect(200, 100);
        rect.transform.x = 400;
        rect.transform.y = 300;
        rect.transform.rotation = Math.PI / 6;
        rect.fillStyle = "#0088ff";
        rect.fillOpacity = 0.8;
        rect.strokeStyle = "#000000";
        rect.strokeWidth = 2;

        const line = new Line(0, 0, 300, 0);
        line.transform.x = 100;
        line.transform.y = 500;
        line.transform.rotation = -Math.PI / 4;
        line.strokeStyle = "#00ff00";
        line.strokeWidth = 5;

        const oval = new Oval(80, 50);
        oval.transform.x = 700;
        oval.transform.y = 200;
        oval.fillStyle = "#ff0000";
        oval.fillOpacity = 0.5;
        oval.strokeStyle = "#ffffff";
        oval.strokeWidth = 2;

        // --- Новая фигура: Triangle ---
        const triangle = new Triangle(150, 120);
        triangle.transform.x = 200;
        triangle.transform.y = 200;
        triangle.transform.rotation = Math.PI / 8;
        triangle.fillStyle = "#00ffaa";
        triangle.fillOpacity = 0.7;
        triangle.strokeStyle = "#ffffff";
        triangle.strokeWidth = 3;

        // --- QuadraticBezier: Параболическая дуга ---
        const quadBezier1 = new QuadraticBezier(100, 400, 250, 100, 400, 400);
        quadBezier1.transform.x = 0;
        quadBezier1.transform.y = 0;
        quadBezier1.strokeStyle = "#ffaa00";
        quadBezier1.strokeWidth = 4;
        quadBezier1.strokeOpacity = 1;
        quadBezier1.fillOpacity = 0; // Без заполнения

        // --- CubicBezier: S-образная кривая ---
        const cubicBezier1 = new CubicBezier(500, 400, 550, 100, 650, 700, 700, 400);
        cubicBezier1.transform.x = 0;
        cubicBezier1.transform.y = 0;
        cubicBezier1.strokeStyle = "#ff00ff";
        cubicBezier1.strokeWidth = 4;
        cubicBezier1.strokeOpacity = 1;
        cubicBezier1.fillOpacity = 0; // Без заполнения

        // --- CubicBezier: Петля ---
        const cubicBezier2 = new CubicBezier(800, 400, 950, 200, 650, 600, 800, 500);
        cubicBezier2.transform.x = 0;
        cubicBezier2.transform.y = 0;
        cubicBezier2.strokeStyle = "#00aaff";
        cubicBezier2.strokeWidth = 4;
        cubicBezier2.strokeOpacity = 1;
        cubicBezier2.fillOpacity = 0; // Без заполнения

        // --- PathBezier: Polyline (открытая ломаная) ---
        const polyline = new PathBezier('polyline', false);
        polyline.addPointLocal(100, 600);
        polyline.addPointLocal(200, 550);
        polyline.addPointLocal(300, 620);
        polyline.addPointLocal(400, 580);
        polyline.addPointLocal(500, 650);
        polyline.strokeStyle = "#00ff00";
        polyline.strokeWidth = 3;
        polyline.strokeOpacity = 1;
        polyline.fillOpacity = 0; // Без заполнения

        // --- PathBezier: Closed Polyline (замкнутый многоугольник) ---
        const closedPoly = new PathBezier('polyline', true);
        closedPoly.addPointLocal(650, 550);
        closedPoly.addPointLocal(750, 500);
        closedPoly.addPointLocal(850, 550);
        closedPoly.addPointLocal(800, 650);
        closedPoly.addPointLocal(700, 650);
        closedPoly.fillStyle = "#aa00ff";
        closedPoly.fillOpacity = 0.6;
        closedPoly.strokeStyle = "#ffffff";
        closedPoly.strokeWidth = 2;

        // --- PathBezier: Bezier mode (кубические сегменты) ---
        const bezierPath = new PathBezier('bezier', false);
        // Первый сегмент (4 точки: p0, p1, p2, p3)
        bezierPath.addPointLocal(100, 750);
        bezierPath.addPointLocal(200, 700);
        bezierPath.addPointLocal(300, 800);
        bezierPath.addPointLocal(400, 750);
        // Второй сегмент (следующие 4 точки)
        bezierPath.addPointLocal(400, 750);
        bezierPath.addPointLocal(500, 700);
        bezierPath.addPointLocal(600, 850);
        bezierPath.addPointLocal(700, 780);
        bezierPath.strokeStyle = "#ff6600";
        bezierPath.strokeWidth = 3;
        bezierPath.strokeOpacity = 1;
        bezierPath.fillOpacity = 0; // Без заполнения

        // --- PathBezier: Catmull-Rom сплайн (открытый) ---
        const catmullOpen = new PathBezier('catmull', false);
        catmullOpen.addPointLocal(150, 900);
        catmullOpen.addPointLocal(250, 850);
        catmullOpen.addPointLocal(350, 920);
        catmullOpen.addPointLocal(450, 880);
        catmullOpen.addPointLocal(550, 950);
        catmullOpen.strokeStyle = "#00ffff";
        catmullOpen.strokeWidth = 3;
        catmullOpen.strokeOpacity = 1;
        catmullOpen.fillOpacity = 0; // Без заполнения

        // --- PathBezier: Catmull-Rom сплайн (замкнутый) ---
        const catmullClosed = new PathBezier('catmull', true);
        catmullClosed.addPointLocal(650, 900);
        catmullClosed.addPointLocal(750, 850);
        catmullClosed.addPointLocal(850, 900);
        catmullClosed.addPointLocal(900, 1000);
        catmullClosed.addPointLocal(800, 1050);
        catmullClosed.addPointLocal(700, 1000);
        catmullClosed.fillStyle = "#ff0066";
        catmullClosed.fillOpacity = 0.5;
        catmullClosed.strokeStyle = "#ffffff";
        catmullClosed.strokeWidth = 2;

        // Сохраняем все фигуры в реф
        shapesRef.current = [
            rect, line, oval,
            triangle,
            quadBezier1,
            cubicBezier1, cubicBezier2,
            polyline, closedPoly, bezierPath, catmullOpen, catmullClosed
        ];
    }, []);

    useEffect(() =>
    {
        if (rendererRef.current)
        {
            rendererRef.current.setLineAlgorithm(lineAlg);
        }
    }, [lineAlg]);

    useEffect(() => 
    {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const renderer = new RasterRenderer(canvas);
        renderer.setLineAlgorithm(lineAlg);
        rendererRef.current = renderer;

        const ro = new ResizeObserver(() => 
        {
            renderer.resize();
        });

        if (containerRef.current) 
        {
            ro.observe(containerRef.current);
        } else {
            ro.observe(canvas);
        }

        let rafId: number;

        const frame = () =>
        {
            const r = rendererRef.current;
            
            if (r) 
            {
                r.beginFrame(true); // Очистка буфера

                // Отрисовка всех фигур из рефа
                for (const shape of shapesRef.current) 
                {
                    shape.drawRaster(r);
                }

                r.commit(); // Вывод на экран
            }
            rafId = requestAnimationFrame(frame);
        };

        rafId = requestAnimationFrame(frame);

        return () => 
        {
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