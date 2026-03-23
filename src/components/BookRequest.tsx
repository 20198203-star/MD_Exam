import { useState, type FormEvent, type ChangeEvent } from "react";

interface RequestData{
    studentName: string;
    studentID: string;
    bookTitle: string;
    author: string;
    reason: string;
    requests: string;
} 

function BookRequest() {
    const [studentName, setStudentName] = useState <string>("");
    const [studentID, setStudentID] = useState <string>("");
    const [bookTitle, setBookTitle] = useState <string>("");
    const [author, setAuthor] = useState <string>("");
    const [reason, setReason] = useState <string>("");
    const [requests, setRequests] = useState <string>("");

    const [submittedData, setSubmittedData] = useState<RequestData | null>(null);

    const handleSubmit = (e:FormEvent<HTMLFormElement>) => {e.preventDefault();

        alert("All fields must not be empty")

        const data: RequestData ={
            studentName, studentID, bookTitle, author, reason, requests
        };

        setSubmittedData(data);

        setStudentName("");
        setStudentID("");
        setBookTitle("");
        setAuthor("");
        setReason("");
        setRequests("");
    }

    return (
      <div>
        <h1>Book Request</h1>
        <form onSubmit = {handleSubmit}>

            <div>
                <label>Name: </label><br/>

                <input type="text" value={studentName} onChange={(e:ChangeEvent<HTMLInputElement>) => setStudentName(e.target.value)}
                />   
            </div>

            <div>
                <label>Student ID: </label><br/>

                <input type="text" value={studentID} onChange={(e:ChangeEvent<HTMLInputElement>) => setStudentID(e.target.value)}
                />   
            </div>

            <div>
                <label>Book Title: </label><br/>

                <input type="text" value={bookTitle} onChange={(e:ChangeEvent<HTMLInputElement>) => setBookTitle(e.target.value)}
                />   
            </div>

            <div>
                <label>Author: </label><br/>

                <input type="text" value={author} onChange={(e:ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
                />   
            </div>

            <div>
                <label>Reason: </label><br/>

                <input type="text" value={reason} onChange={(e:ChangeEvent<HTMLInputElement>) => setReason(e.target.value)}
                />   
            </div>

            <div>
                <label>Requests: </label><br/>

                <textarea value={requests} onChange={(e:ChangeEvent<HTMLTextAreaElement>) => setRequests(e.target.value)}
                />   
            </div>

            <button type="submit">
                Submit
            </button>
        </form>

        {submittedData && (
        <div>
            <h3>Submitted Requests</h3>
            <p>Name: {submittedData.studentName}</p>
            <p>Student ID: {submittedData.studentID}</p>
            <p>Book Title: {submittedData.bookTitle}</p>
            <p>Author: {submittedData.author}</p>
            <p>Reason: {submittedData.reason}</p>
            <p>Requests: {submittedData.requests}</p>
        </div>
        )}
      </div>
      

    )
  }
  
  export default BookRequest