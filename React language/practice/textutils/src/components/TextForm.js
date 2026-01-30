import React, { useState } from 'react'



export default function TextForm(props) {
     const handleUpClick=()=>{
        // console.log("uppercase was clicked"+ text);
        let newText=text.toUpperCase();
        settext(newText);
        props.showAlert("Converted to uppercase","success");
        
    }
    const handleLoClick=()=>{
        // console.log("uppercase was clicked"+ text);
        let newText=text.toLowerCase();
        settext(newText);
        props.showAlert("text cleared","success");
        
    }
    const handleOnChange=(event)=>{
        // console.log("on change");
        settext(event.target.value);
        
    }
    //credit A
    // const handleCopy=()=>{
    //     console.log("i am copy");
    //     var text=document.getElementById("myBox");
    //     text.select();
    //     text.setSelectionRange(0,9999);
    //     navigator.clipboard.writeText(text.value);
    //     props.showAlert("Copied to clipboard","success");

    // }

    // //credit: coding wala
    // const handleExtraSpaces=()=>{
    //     let newText=text.split(/[ ]+/);
    //     settext(newText.join(" "));
    //     props.showAlert("Extra spaces removed","success");
    // }



    const [text, settext] = useState("Enter your text here");
    // settext("new text");
    return (
        <>
        <div className="container" style={{color: props.mode==='dark'?'white':'black'} }>
            <h1 >{props.heading}</h1>
            <div className="mb-3">
                
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundcolor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'black'}}  id="myBox" rows="5"></textarea>
            </div>
            <button type="button" className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to uppercase</button>
             <button type="button" className="btn btn-primary mx-1"  onClick={handleLoClick}>Convert to lowercase</button>
             
        </div>
            <div className="container my-3" style={{color: props.mode==='dark'?'white':'black'}}>
            <h1>your text summary</h1>
            <p>{text.split(" ").length} words and {text.length} charcter</p>
            <p>{0.008 * text.split(" ").length} minutes read</p>
            <h2>Preview</h2>
            <p>{text.length>0?text:"Enter something in the above textbox to preview it here"}</p>
        </div>
        </>
    )
}
