import React from 'react'
import Card from './components/Card';

const App = () => {
  return (
    <div className='flex'>
      <Card name="Maimoona" description="Software Engineer" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWY1LXi5XOe8pgBcHAEM_sSzyrWyG_e7KFZrC7SJR4Pw&s=10" />

        <Card name="Khadija" description="Video Editor" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThgOGyRAhQc6Eoijc8VzcSsJ6AklI-8wnYyfh0kQiyldqcWZ7JSS132rfA&s=10" />
    </div>
  )
}

export default App;
