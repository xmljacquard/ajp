function clearNodelist() {
    const nodelist = document.getElementById("nodelist");
    nodelist.replaceChildren();
}

// Add an action for the Evaluate button
document.getElementById("evaluate").addEventListener("click", () => {
    const query    = queryEditor   .getValue();
    const queryArg = queryArgEditor.getValue();

    try {
        const options = {
            stylesheetLocation: "xslt/ajp.sef.json",
            initialTemplate:    "Q{http://xmljacquard.org/ajp}evaluateToArrayAndDisplay",
            templateParams:     {
                                    "jsonpathQuery" : query,
                                    "rootString"    : queryArg
                                },
            destination:        "raw"
        };
        const output = SaxonJS.transform(options);

        resultEditor.session.setMode("ace/mode/json");
        resultEditor.setValue(JSON.stringify(output.principalResult, null, 2));
        resultEditor.container.style.color = "black";
    } catch (e) {
        resultEditor.session.setMode("ace/mode/text");
        resultEditor.setValue(e.message);
        resultEditor.container.style.color = "red";

        clearNodelist()
    }
});

// Add an action for the Get AST button
document.getElementById("ast").addEventListener("click", () => {

    const query   = queryEditor.getValue();
    try {
        const options = {
            stylesheetLocation: "xslt/ajp.sef.json",
            initialFunction:    "Q{http://xmljacquard.org/ajp}getAstString",
            functionParams:     [ query ],
            destination:        "raw"
        };
        const output = SaxonJS.transform(options);

        resultEditor.session.setMode("ace/mode/xml");
        resultEditor.setValue(output.principalResult);
        resultEditor.container.style.color = "black";

        clearNodelist()
    }  catch (e) {
        resultEditor.session.setMode("ace/mode/text");
        resultEditor.setValue(e.message);
        resultEditor.container.style.color = "red";

        clearNodelist();
    }
});