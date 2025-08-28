export default function Heading({title,description}){
    return(
        <div className="h-auto w-full text-center py-4 mt-20">
            <h1 className="text-sky-500">{title}</h1>
            <p className="text-2xl text-stone-300">
                {description}
            </p>
        </div>
    );
}