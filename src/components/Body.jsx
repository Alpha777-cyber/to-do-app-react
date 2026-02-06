import React from 'react'

function Body() {
  return (
    <div className='body'>

      <div className="sidebar">
        <h3>Dashboard</h3>
        
        <div className="navigate">
          <div className="nav">Add task</div>
          <div className="nav">Update task</div>
          <div className="nav">Complete task</div>
          <div className="nav">Delete task</div>
        </div>

      </div>

      <div className="mainbar">
        <h2 className='ready'>Ready to start...</h2>

        <div className="tasks">
          <div className="card">
            <h3>coding</h3>
          </div>
          <div className="card">
            <h3>praying</h3>
          </div>
          <div className="card">
            <h3>studying</h3>
          </div>
        </div>

        <div className="bars">
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

      </div>

    </div>
  )
}

export default Body;


