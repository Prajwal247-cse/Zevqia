import { motion } from "framer-motion";
export default function HeroArt(){return(<div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
<motion.div className="absolute -left-6 top-6 h-56 w-56 rounded-full bg-blue-200/60 blur-3xl" animate={{x:[0,30,0],y:[0,20,0]}} transition={{duration:9,repeat:Infinity}}/>
<motion.div className="absolute -right-4 bottom-4 h-48 w-48 rounded-full bg-sky/50 blur-3xl" animate={{x:[0,-25,0],y:[0,-25,0]}} transition={{duration:11,repeat:Infinity}}/>
<motion.svg viewBox="0 0 400 400" className="relative h-full w-full" animate={{y:[0,-12,0]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}}>
<polygon points="70,80 330,80 330,140 70,140" fill="#080D1B"/><polygon points="70,260 330,260 330,320 70,320" fill="#080D1B"/><polygon points="250,140 330,140 150,260 70,260" fill="#477BFF"/><polygon points="250,140 330,140 290,170 210,170" fill="#B8C2D6" fillOpacity=".55"/></motion.svg>
<motion.div className="absolute right-4 top-10 h-4 w-4 rotate-45 bg-brand" animate={{rotate:[45,225,45]}} transition={{duration:8,repeat:Infinity}}/>
<motion.div className="absolute bottom-16 left-6 h-3 w-3 rounded-full bg-navy" animate={{y:[0,-18,0]}} transition={{duration:5,repeat:Infinity}}/></div>);}
