// const heading=React.createElement("h1",{id:"heading"},"Hello World Using React!!");
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading)


const parent=React.createElement("div",{id:"parent"},
    [
        React.createElement("div",{id:"child1"},
            [
                React.createElement("h1",{},"H1 from Child1"),
                React.createElement("h2",{},"H2 from Child1"),
            ]
        ),
        React.createElement("div",{id:"child2"},
            [
                React.createElement("h1",{},"H1 from Child2"),
                React.createElement("h2",{},"H2 from Child2"),
            ]
        ),
    ],
);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);