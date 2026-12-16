ace.require("ace/ext/language_tools");

var queryEditor = ace.edit('query-editor');
queryEditor.session.setMode('ace/mode/text');
queryEditor.setOptions({
  enableBasicAutocompletion: false,
  enableSnippets: false,
  enableLiveAutocompletion: false
});

// Force the id so that it is associated with the label
var queryEditorTextarea = queryEditor.textInput.getElement();
queryEditorTextarea.id = 'query-editor-textarea';

var queryArgEditor = ace.edit('query-arg-editor');
queryArgEditor.session.setMode('ace/mode/json');
queryArgEditor.setOptions({
  enableBasicAutocompletion: true,
  enableSnippets: true,
  enableLiveAutocompletion: false
});
queryArgEditor.renderer.setScrollMargin(0, 0, 0, 20);

// Force the id so that it is associated with the label
var queryArgTextarea = queryArgEditor.textInput.getElement();
queryArgTextarea.id = 'query-arg-editor-textarea';

queryArgEditor.session.setTabSize(2);
queryArgEditor.session.setUseSoftTabs(true);

var resultEditor = ace.edit('result-editor');
resultEditor.session.setMode('ace/mode/json');
resultEditor.session.setTabSize(2);
resultEditor.session.setUseSoftTabs(true);
resultEditor.renderer.setScrollMargin(0, 0, 0, 20);

// Force the id so that it is associated with the label
var resultEditorTextarea = resultEditor.textInput.getElement();
resultEditorTextarea.id = 'result-editor-textarea';