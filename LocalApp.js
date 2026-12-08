const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading" }, "I am a heading"),
    React.createElement("h2", { id: "subheading" }, "I am a subheading"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", { id: "heading2" }, "I am a heading2"),
    React.createElement("h2", { id: "subheading2" }, "I am a subheading2"),
  ]),
]);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("local-root"));
root.render(parent);
