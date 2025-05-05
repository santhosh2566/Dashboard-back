import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from './HeaderPage/Header';
import EmployeeForm from './Employee/EmployeForm';
import ViewEmployees from './Employee/ViewEmployee';
import ProjectMain from './Project/ProjectMain';
import ProjectForm from './Project/ProjectForm';
import ViewProjects from './Project/ViewProject';
import Dashboard from './Dashboard/Dashboard';
import AddTask from './Task/AddTask';
import ViewTasks from './Task/ViewTask';

function App() {
  return (
    <div className="App">
      <Router>
        <Header />      

        <Routes>
          <Route path="/" element={
            <>
              <Helmet>
                <title>Dashboard</title>
              </Helmet>
              <Dashboard />
            </>
          } />

          <Route path="/add-employee" element={
            <>
              <Helmet>
                <title>Add Employee</title>
              </Helmet>
              <EmployeeForm />
            </>
          } />

          <Route path="/view-employee" element={
            <>
              <Helmet>
                <title>View Employees</title>
              </Helmet>
              <ViewEmployees />
            </>
          } />

          <Route path="/Projects" element={
            <>
              <Helmet>
                <title>Projects</title>
              </Helmet>
              <ProjectMain />
            </>
          } />

          <Route path="/add-project" element={
            <>
              <Helmet>
                <title>Add Project</title>
              </Helmet>
              <ProjectForm />
            </>
          } />

          <Route path="/view-project" element={
            <>
              <Helmet>
                <title>View Projects</title>
              </Helmet>
              <ViewProjects />
            </>
          } />

          <Route path="/add-task" element={
            <>
              <Helmet>
                <title>Add Task</title>
              </Helmet>
              <AddTask />
            </>
          } />

          <Route path="/view-task" element={
            <>
              <Helmet>
                <title>View Tasks</title>
              </Helmet>
              <ViewTasks />
            </>
          } />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
