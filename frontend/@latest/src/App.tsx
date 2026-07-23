
import {useState} from 'react';
import { useEffect } from 'react';

import axios  from 'axios';



import './App.css';
function App() {

  type TableOfContents = {
    book:string,
    chapters: string[]
  };
  let [toc, setToc] = useState([]);
  let [chapters, setChapters] = useState([]);
  const BASE_URL:string = 'http://localhost:3000';
  useEffect(() => {
    // chapters is an array of strings
    const fetchTableOfContents = async (): Promise<void> => {
      const response = await axios.get<TableOfContents>(`${BASE_URL}/api/toc`);
      console.log(response.data);
    }
    fetchTableOfContents();
  }, [])

  return (
    <Layout />
  )
}


function Layout() {

  return (
    <div id = 'layout'>
      <a href="#menu" id="menuLink" className="menu-link">
          <span></span>
      </a>
      <Menu />
      <Main />
    </div>
  )
}

function Menu() {
  return (
    <div id = 'menu'>
      <div className="pure-menu">
          <a className="pure-menu-heading" href="/">Table of Contents</a>
          <ul className="pure-menu-list">
            <li className="pure-menu-item">
              <a href="#" className="pure-menu-link">Chapter 1</a>
            </li>
          </ul>
      </div>
    </div>
  )
}

function Main() {
  return (
    <div id= 'main'>
      <PageHeader />
      <PageContent />
    </div>
  )
}


function PageHeader() {
  return (
    <div className="header">
      <h1>The Adventures of Sherlock Holmes</h1>
      <h2>by Sir Arthur Doyle</h2>
    </div>
  )
}

function PageContent() {
  return (
    <div className = 'content'>
      <h2 className="content-subhead">Table of Contents</h2>
      <div className="pure-menu">
        <ul className="pure-menu-list">
          <li className="pure-menu-item">
            <a href="#" className="pure-menu-link">Chapter 1</a>
          </li>
        </ul>
      </div>
    </div>
  )
}


export default App