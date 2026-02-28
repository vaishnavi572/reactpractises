function NinthComponent(props) {
    //conditioning rendering means we can render the component based on the condition
    //using if statement
    let iswon=props.iswon;
    function won(){
        return "won the match";
    }
    function loss(){
        return "lost the match";
    }
    return (
        <div>
            <h1>this is ninth component</h1>
            {iswon?<h1>{won()}</h1>:<h1>{loss()}</h1>} 
            {/* using ternary operator */}
        </div>
    )
}
export default NinthComponent