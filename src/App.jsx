import React from "react";
import MarksProvider from "./MarksContext";
import AddMarks from "./AddMarks";
import MarksList from "./MarksList"; 

export default function App() {
    return (
        <MarksProvider>
            <div className="app-container">
                <h1>Welcome to KL University Marks Portal</h1>
                <AddMarks />
                <hr />
                <MarksList />
            </div>
        </MarksProvider>
    );
}