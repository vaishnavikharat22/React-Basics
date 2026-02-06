function handleClick(){
    console.log("Hello All !");
}

function handleMouseOver(){
    console.log("bye");
}

function handleDoubleClick(){
    console.log("get lost");
}

export default function Button() {
    return (
        <div>
            <button onClick={handleClick}>click me</button>
            <p onMouseOver={handleMouseOver}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit odio praesentium repudiandae, quis quia sit earum dolor magni impedit nisi rem ea facilis harum provident dicta quos, explicabo debitis? Nam.</p>
            <button onDoubleClick={handleDoubleClick}>double click me!</button>
        </div>
    );
}