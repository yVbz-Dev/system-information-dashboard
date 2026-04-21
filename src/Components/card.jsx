export default function Card(props) {
    return (
        <>
            <div className="
                border border-white/20 rounded-sm shadow-lg backdrop-blur-lg
                bg-white/10 p-2 m-4 transition-all duration-300
                -[80%] w-[80%]
                hover:shadow-[0_0_4px_rgba(255,255,255,0.1)]
                hover:border-white-500/20
                hover:-translate-y-0.5
            ">
                <h1 className="text-white/40 text-center uppercase 
                    font-inter font-extrabold text-[1.3rem] tracking-wide
                ">{props.title}</h1>
                <p className="text-white text-center
                    font-inter font-normal
                ">{props.text}</p>
            </div>
        </>
    )
}