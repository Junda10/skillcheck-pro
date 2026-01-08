import Editor from '@monaco-editor/react';

const EditorWindow = ({ code, onChange, language = "javascript" }) => {
    return (
        <div className="flex-1 h-full border-l border-slate-700 bg-[#1e1e1e]">
            <Editor
                height="100%"
                width="100%"
                theme="vs-dark"
                language={language}
                value={code}
                onChange={onChange}
                options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    padding: { top: 20 },
                    wordWrap: "on",
                    lineNumbers: "on",
                    glyphMargin: false,
                    folding: true,
                    lineDecorationsWidth: 0,
                    lineNumbersMinChars: 3
                }}
            />
        </div>
    );
};

export default EditorWindow;
