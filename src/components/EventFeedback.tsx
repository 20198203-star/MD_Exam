import { useState, useRef, type FormEvent, type ChangeEvent } from "react";

interface FeedbackData{
    name: string;
    email: string;
    feedback: string;
}

function EventFeedback() {
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const feedbackRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {e.preventDefault();

        if(nameRef.current && emailRef.current && feedbackRef.current){
            const data: FeedbackData = {
                name: nameRef.current.value,
                email: emailRef.current.value,
                feedback: feedbackRef.current.value,
            }

            console.log("Form Data", data);
            alert("Check the console for Feedback data")
        }
    
    }
    return (
        <div>
            <form onSubmit = {handleSubmit}>
                <div>
                    <label>Name: </label><br/>
                    <input type="text" ref={nameRef}/>
                </div>
                <div>
                    <label>Email: </label><br/>
                    <input type="text" ref={emailRef}/>
                </div>
                <div>
                    <label>Feedback: </label><br/>
                    <textarea ref={feedbackRef}/>
                </div>
                <br/>
                <button type="submit">
                    Submit
                </button>
            </form>
        </div>
        
    )
  }
  
  export default EventFeedback