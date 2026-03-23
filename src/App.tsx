// 1. Добавляем импорты motion и useLocation
import { AnimatePresence, motion } from "framer-motion";
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';

import Gallery from "./screens/Gallery.tsx";
import Editor from "./screens/Editor.tsx";
import Main from "./screens/Main.tsx";

import "./css/TailwindcssStyles.css"
import "./App.css";

function AnimatedRoutes() 
{
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route
                    path="/gallery/"
                    element={
                        <PageTransition>
                            <Gallery />
                        </PageTransition>
                    }
                />
                <Route
                    path="/editor/:id"
                    element={
                        <PageTransition>
                            <Editor />
                        </PageTransition>
                    }
                />
                <Route
                    path="/"
                    element={
                        <PageTransition>
                            <Main />
                        </PageTransition>
                    }
                />
            </Routes>
        </AnimatePresence>
    );
}

/*Обёртка для удобства. Тут берём аргумент чилдрен типа React.ReactNode*/
function PageTransition({children} : {children: React.ReactNode})
{
    return (
        <motion.div
            initial={{ opacity: 0.5}}
            animate={{ opacity: 1}} 
            exit={{ opacity: 0}} 
            transition={{ duration: 0.2 }}
            className="w-full h-full"
        >
            {children}
        </motion.div>
    );
}

export default function App() 
{
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-slate-900 text-white flex flex-col">
                <Link to="/" className="fixed left-1/2 -translate-x-1/2 text-white font-bold text-1 hover:text-gray-300">
                    Vector Engine
                </Link>
                
                <nav className="flex flex-row gap-4 pl-4 pb-1 border-b-2 border-slate-800">
                    <div className=" fixed flex flex-row gap-4">
                        <Link to="/" className="text-gray-400 hover:text-white hover:font-extrabold transition-colors">
                            Главная
                        </Link>
    
                        <Link to="/gallery" className="text-blue-400 hover:text-blue-300 hover:font-extrabold font-bold transition-colors">
                            Галерея
                        </Link>
                    </div>
                    
                    <p className="text-transparent">эта часть не видна на сайте, она для того, чтобы fixed часть не схлопывалась</p>

                    {/*<Link to="/editor/1" className="text-green-400 hover:text-green-300 hover:font-extrabold transition-colors">
                        Редактор
                    </Link>*/}
                </nav>
                
                <div className="flex-1 relative overflow-hidden">
                    <AnimatedRoutes />
                </div>
            </div>
        </BrowserRouter>
    );
}