const validateBtn = document.getElementById("validateBtn");
const formatBtn = document.getElementById("formatBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");

let editor;

// Setup Monaco
require.config({ paths: { vs: 'https://unpkg.com/monaco-editor@latest/min/vs' } });

require(['vs/editor/editor.main'], function () {

    //JSON validation
    monaco.languages.json.jsonDefaults.setDiagnosticsOptions({
        validate: true,
        allowComments: false,
        schemas: [],
        enableSchemaRequest: false
    });
    // THEME
    monaco.editor.defineTheme('customDark', {
    base: 'vs-dark',
    inherit: true,
    rules: [],
    colors: {
        'editor.background': '#252540',
        'editorLineNumber.foreground': '#8585ad',
        'editorCursor.foreground': '#4fc3f7',
        'editor.selectionBackground': '#3a3a5f',
        'editor.lineHighlightBackground': '#2e2e4d',
        'editorIndentGuide.background': '#3a3a5f',
        'editorIndentGuide.activeBackground': '#4fc3f7'
    }
    });

    editor = monaco.editor.create(document.getElementById('jsonInput'), {
        value: '{\n  "name": "test"\n}\n\n\n',
        language: 'json',
        theme: 'customDark',
        automaticLayout: true,
        minimap: { enabled: false }
    });

});

validateBtn.addEventListener("click", () => {

    const model = editor.getModel();
    const markers = monaco.editor.getModelMarkers({ resource: model.uri });

    if (!editor.getValue().trim()) {
        showError("Editor is empty.");
        return;
    }

    if (markers.length === 0) {
        showSuccess("Valid JSON");
    } else {
        const firstError = markers[0];
        showError(
            `Syntax Error at Line ${firstError.startLineNumber} : ${firstError.message}`
        );
    }
});


formatBtn.addEventListener("click", () => {
    if (!editor) return;

    const text = editor.getValue().trim();

    if (!text) {
        showError("Write content first....");
        return;
    }

    const model = editor.getModel();
    const markers = monaco.editor.getModelMarkers({
        resource: model.uri
    });

    // If Monaco detected syntax errors
    if (markers.length > 0) {
        const error = markers[0];

        editor.setPosition({
            lineNumber: error.startLineNumber,
            column: error.startColumn
        });

        editor.revealLineInCenter(error.startLineNumber);
        editor.focus();

        showError(
            `Syntax Error at Line ${error.startLineNumber}, Column ${error.startColumn}: ${error.message}`
        );

        return;
    }

    try {
        const parsed = JSON.parse(text);
        const formatted = JSON.stringify(parsed, null, 4);
        editor.setValue(formatted);
        showSuccess("JSON formatted successfully ✅");
    } catch (error) {
        showError("Unexpected error while formatting.");
    }
});


clearBtn.addEventListener("click", () => {
    editor.setValue("");
    output.textContent = "";
    output.className = "output";
});

function showSuccess(message) {
    output.textContent = message;
    output.className = "output success";
}

function showError(message) {
    output.textContent = message;
    output.className = "output error";
}