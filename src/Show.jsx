function Show() {
    function show() {
        console.log("you have clicked");
    }
    return(
        <>  
            <button onClick={show}>Click</button>
        </>
    )
}
export default Show;