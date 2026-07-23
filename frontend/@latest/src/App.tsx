
import {useState} from 'react';
import { useEffect } from 'react';

import axios  from 'axios';


type TableOfContents = {
  book:string,
  chapters: string[];
};

type ChaptersProps = {
  chapters: string[];
}

type ChapterProps = {
  chapter:string;
}


import './App.css';
function App() {




  let [tableOfContents, setTableOfContents] = useState<TableOfContents | null>(null);
  const BASE_URL:string = 'http://localhost:3000';
  useEffect(() => {
    // chapters is an array of strings
    // {book: 'The Adventures of Sherlock Holmes', chapters: Array(12)}
    const fetchTableOfContents = async (): Promise<void> => {
      const response = await axios.get<TableOfContents>(`${BASE_URL}/api/toc`);
      setTableOfContents(response.data);


    }
    fetchTableOfContents();
  }, [])
  const chapters =  tableOfContents === null ? [] : tableOfContents.chapters;
  return (
    <Layout chapters = {chapters}/>
  )
}




function Layout({chapters}: ChaptersProps) {

  return (
    <div id = 'layout'>
      <a href="#menu" id="menuLink" className="menu-link">
          <span></span>
      </a>
      <Menu chapters = {chapters} />
      <Main />
    </div>
  )
}

function Menu({chapters}:ChaptersProps) {
  return (
    <div id = 'menu'>
      <div className="pure-menu">
          <a className="pure-menu-heading" href="/">Table of Contents</a>
          <ul className="pure-menu-list">
            {chapters.map((chapter, indx) => {
              return <MenuLinks chapter = {chapter} key = {indx} />
            })}
          </ul>
      </div>
    </div>
  )
}

function MenuLinks({chapter}: ChapterProps) {
  return (
    <li className="pure-menu-item">
      <a href="#" className="pure-menu-link">{chapter}</a>
    </li>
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