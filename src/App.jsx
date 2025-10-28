import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let data = 
  [
    {id:1, date: "2022-09-01", views: 100, article: "Article 1" },
    {id:2, date: "2023-09-01", views: 100, article: "Article 1" },
    {id:3, date: "2023-09-02", views: 150, article: "Article 2" },
    {id:4, date: "2023-09-02", views: 120, article: "Article 3" },
    {id:5, date: "2020-09-03", views: 200, article: "Article 4" }
  ]

 const [filteredData, setFilteredData] = useState(data);

const sortByDate = () => {
  data.sort((a, b) => new Date(b.date) - new Date(a.date));
  setFilteredData(data);
}

const sortByViews = () => {
  data.sort((a, b) => new Date(b.date) - new Date(a.date));
  data.sort((a, b) => b.views - a.views);
  setFilteredData(data);
}

  return (
    <>
      <h1>
        Date and View Table
      </h1>
      <div style={{display: "flex", gap: "10px",justifyContent: "left"}}>
        <button onClick={sortByDate}>Sort by Date</button>
        <button onClick={sortByViews}>Sort by Views</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
         </thead>
         <tbody>
          {filteredData.map((ele) => (
            <tr key={ele.id}>
              <td>{ele.date}</td>
              <td>{ele.views}</td>
              <td>{ele.article}</td>
            </tr>
          ))}
         </tbody> 
      </table>
    </>
  )
}

export default App
