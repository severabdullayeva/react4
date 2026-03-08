import './App.css';
import { useState, useEffect } from 'react';
function App() {
  const [data, setData] = useState([])

  const [name , setName] = useState("")

  const [value, setValue] = useState("");

  useEffect(() => {
    fetch("https://5ea5ca472d86f00016b4626d.mockapi.io/brotherhood")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setData(data)
      })

  }, [])

  const handleSearch = (e) => {
    setName(e.target.value)
  }

  const handleSelect = (e) => {
    setValue(e.target.value)
  }

  return (
    <div className='table'>
      <select onChange={handleSelect} value={value}>
        <option value="">All</option>
        <option value="Management">Management</option>
        <option value="Recruitment">Recruitment</option>
        <option value="Security">Security</option>

      </select>
      <input type='text' placeholder='Name ile axtar'
      onChange={handleSearch} value={name}/>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {data
          .filter(item => item.name.toUpperCase().includes(name.toUpperCase()) &&
          (item.department === value || value === "")
        )
          .map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.department}</td>
              <td>{item.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
