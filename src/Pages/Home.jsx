import React from "react";
import Navbar from "../components/Navbar";
import Select from "react-select";
import { IoCodeSlashSharp } from "react-icons/io5";
import { IoCopy } from "react-icons/io5";
import Editor from "@monaco-editor/react";
import { PiExport } from "react-icons/pi";
import { useState } from "react";
import { ImNewTab } from "react-icons/im";
import { HashLoader } from "react-spinners";
import { TbRefresh } from "react-icons/tb";
import { GoogleGenAI } from "@google/genai";
import { toast } from "react-toastify";
const Home = () => {
  const options = [
    { value: "html-css", label: "HTML + CSS" },
    { value: "html-tailwind", label: "HTML + Tailwind CSS" },
    { value: "html-bootstarp", label: "HTML + Bootstarp" },
    { value: "html-css-js", label: "HTML + CSS + JS" },
    { value: "html-tailwind-bootstarp", label: "HTML + Tailwind + Bootstarp" },
  ];

  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  function extractCode(response) {
  // Regex se triple backticks ke andar ka content nikal lo
  const match = response.match(/```(?:\w+)?\n([\s\S]*?)```/);
  return match ? match[1].trim() : response.trim();
}
const copycode=async()=>{
      try {
      await navigator.clipboard.writeText(code);
      toast.success("code coppied successfully")
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error("failed tot copy")
    }
  
};
const downloadFile = () => {
  const fileName = "GenUI-Code.html";
  const blob = new Blob([code], { type: 'text/plain' });
  let url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
  toast.success("File downloaded");
};
  // The client gets the API key from the environment variable `GEMINI_API_KEY`.
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyDIrr7WKOQZXfS6nWK-1TAS-0Is7yteTxU",
  });
  async function getResponses() {
    setLoading(true);
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
     You are an experienced programmer with expertise in web development and UI/UX design. You create modern, animated, and fully responsive UI components. You are highly skilled in HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, React, Next.js, Vue.js, Angular, and more.

Now, generate a UI component for: ${prompt}  
Framework to use: ${framework.value}  

Requirements:  
The code must be clean, well-structured, and easy to understand.  
Optimize for SEO where applicable.  
Focus on creating a modern, animated, and responsive UI design.  
Include high-quality hover effects, shadows, animations, colors, and typography.  
Return ONLY the code, formatted properly in **Markdown fenced code blocks**.  
Do NOT include explanations, text, comments, or anything else besides the code.  
And give the whole code in a single HTML file.
    `,
    });
    console.log(response.text);
    setCode(extractCode(response.text));
    setOutputScreen(true);
    setLoading(false);
  };
  

  return (
    <>
      <Navbar />
      <div className="flex items-center px-[100px] justify-between gap-[20px]">
        <div className="left w-[50%] h-[80vh] bg-[#1A1B1E] mt-5">
          <h3 className="text-[25px] ml-2 mt-2 font-semibold logo_text">
            Build UI like magic
          </h3>
          <p className="text-[gray] mt-2 ml-2 text-[16px]">
            Describe your component and let AI will code for you.
          </p>
          <p className="text-[15px] font-[700] mt-4 ml-2">FrameWork</p>
          <Select
            className="mt-2 ml-3"
            options={options}
            styles={{
              control: (base) => ({
                ...base,
                backgroundColor: "#1a1a1a",
                borderColor: "#333",
                color: "#fff",
                boxShadow: "none",
                "&:hover": { borderColor: "#555" },
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: "#111",
                border: "1px solid #333",
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isFocused ? "#222" : "#111",
                color: "#fff",
                "&:active": { backgroundColor: "#333" },
              }),
              singleValue: (base) => ({
                ...base,
                color: "#fff",
              }),
              placeholder: (base) => ({
                ...base,
                color: "#aaa",
              }),
              input: (base) => ({
                ...base,
                color: "#fff",
              }),
            }}
            onChange={(e) => {
              setFramework(e.value);
            }}
          />
          <p className="text-[15px] font-[700] mt-5 ml-2">
            Describe your component?
          </p>
          <textarea
            onChange={(e) => {
              setPrompt(e.target.value);
            }}
            value={prompt}
            className="w-full min-h-[200px] rounded-xl bg-[#0e0e0e] mt-3 p-[15px]"
            placeholder="Describe your component in detail "
          ></textarea>
          <button
            onClick={getResponses}
            className="flex items-center p-3 rounded-lg ml-auto mt-2 border-0 
    bg-gradient-to-tr from-amber-400 to-amber-600 
    text-white font-semibold shadow-md 
    px-5 gap-2 transition-all 
    hover:opacity-90 hover:scale-[1.02] active:scale-95"
          >
            Generate
          </button>
        </div>
        <div className="right relative left mt-2 w-[50%] h-[80vh] bg-[#1A1B1E] rounded-xl">
          {outputScreen === false ? (
            <>
              {loading === true ? (
                <>
                  <div className="loader absolute left-0 top-0 w-full  h-full flex items-center justify-center bg-[rgb(0,0,0,0.5)]">
                    <HashLoader />
                  </div>
                </>
              ) : (
                ""
              )}

              <div className="skeleton w-full h-full flex items-center flex-col justify-center">
                <div className="cirlce flex items-center justify-center p-[20px] w-[70px] flex items-center justify-center text-[30px] h-[70px] rounded-[50%] bg-gradient-to-tr from-amber-400 to-amber-600 ">
                  <IoCodeSlashSharp />
                </div>
                <p className="text-[16px] text-[gray] mt-3">
                  Your component & code will appear here.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="top bg-[#17171C] w-full h-[60px]  flex items-center gap-[15px] px-[20px]">
                <button
                  onClick={() => {
                    setTab(1);
                  }}
                  className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${
                    tab === 1 ? "bg-[#333]" : ""
                  }`}
                >
                  Code
                </button>
                <button
                  onClick={() => {
                    setTab(2);
                  }}
                  className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${
                    tab === 2 ? "bg-[#333]" : ""
                  }`}
                >
                  Preview
                </button>
              </div>
              <div className="top-2 bg-[#17171C] w-full h-[60px] flex items-center justify-between gap-[15px] px-[20px]">
                <div className="left">
                  <p className="font-bold">Code Editor</p>
                </div>

                <div className="right flex items-center gap-[10px]">
                  {tab === 1 ? (
                    <>
                      <button onClick={copycode} className="copy w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]">
                        <IoCopy />{" "}
                        {/* This likely represents a 'Copy' icon component */}
                      </button>
                      <button onClick={downloadFile} className="export w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]">
                        <PiExport />{" "}
                        {/* This likely represents an 'Export' icon component (note: PiExpor is incomplete in the image) */}
                      </button>
                    </>
                  ) : (
                    <>
                      ""
                    </>
                  )}
                </div>
              </div>
              <div className="editor h-full">
                {tab === 1 ? (
                  <>
                    <Editor
                      height="100%"
                      theme="vs-dark"
                      language="html"
                      value={code}
                    />
                  </>
                ) : (
                  <>
                    <iframe  srcDoc={code} className="preview w-full h-full bg-white text-black flex items-center justify-center"></iframe>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
