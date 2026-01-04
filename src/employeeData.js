// employeeData.js - Data generator for 100 employees
export function generateEmployeeData() {
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  const positions = ['Software Engineer', 'Senior Developer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'QA Engineer', 'Systems Analyst', 'Database Administrator', 'Network Engineer', 'Security Specialist', 'Mobile Developer', 'UI/UX Designer', 'Product Manager', 'Project Manager', 'Data Scientist', 'Business Analyst', 'Technical Lead', 'Scrum Master', 'Solution Architect'];
  const departments = ['Engineering', 'Product Development', 'Quality Assurance', 'DevOps', 'Data Science', 'UX/Design', 'Product Management', 'IT Infrastructure', 'Security', 'Research & Development'];
  
  const employees = [];
  
  for (let i = 1; i <= 100; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const position = positions[Math.floor(Math.random() * positions.length)];
    const department = departments[Math.floor(Math.random() * departments.length)];
    const salary = Math.floor(Math.random() * 100000) + 50000;
    const avatar = '👨‍💼';
    
    employees.push({
      id: i,
      name: `${firstName} ${lastName}`,
      position: position,
      department: department,
      salary: salary,
      avatar: avatar
    });
  }
  
  return employees;
}