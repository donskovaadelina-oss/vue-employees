<template>
  <div class="app">
    <header class="app-header">
      <h1>📊 Company Employees</h1>
      <p>Interactive table with search and sorting - Performance Test (100 employees)</p>
    </header>

    <div class="search-container">
      <input
        v-model="searchTerm"
        type="text"
        placeholder="🔍 Search by name, position, or department..."
        class="search-input"
      />
      <div class="results-count">
        Showing {{ sortedEmployees.length }} of {{ employees.length }} employees
      </div>
    </div>

    <!-- Employees Table -->
    <div class="table-container">
      <table class="employees-table">
        <thead>
          <tr>
            <th>Avatar</th>
            <th @click="handleSort('name')" class="sortable">
              Name {{ getSortSymbol('name') }}
            </th>
            <th @click="handleSort('position')" class="sortable">
              Position {{ getSortSymbol('position') }}
            </th>
            <th @click="handleSort('department')" class="sortable">
              Department {{ getSortSymbol('department') }}
            </th>
            <th @click="handleSort('salary')" class="sortable">
              Salary {{ getSortSymbol('salary') }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="employee in sortedEmployees" :key="employee.id">
            <td class="avatar-cell">{{ employee.avatar }}</td>
            <td class="name-cell">{{ employee.name }}</td>
            <td class="position-cell">{{ employee.position }}</td>
            <td class="department-cell">{{ employee.department }}</td>
            <td class="salary-cell">${{ employee.salary.toLocaleString() }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Performance Statistics -->
    <div class="stats-section">
      <h2>📈 Department Statistics</h2>
      <div class="stats-grid">
        <div v-for="(data, dept) in departmentStats" :key="dept" class="stat-card">
          <h3>{{ dept }}</h3>
          <p>Employees: {{ data.count }}</p>
          <p>Average: ${{ Math.round(data.total / data.count).toLocaleString() }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { generateEmployeeData } from './employeeData.js';

export default {
  name: 'App',
  data() {
    return {
      employees: generateEmployeeData(),
      searchTerm: '',
      sortConfig: {
        key: null,
        direction: 'asc'
      }
    }
  },
  computed: {
    filteredEmployees() {
      const term = this.searchTerm.toLowerCase();
      return this.employees.filter(employee =>
        employee.name.toLowerCase().includes(term) ||
        employee.position.toLowerCase().includes(term) ||
        employee.department.toLowerCase().includes(term)
      )
    },
    sortedEmployees() {
      if (!this.sortConfig.key) return this.filteredEmployees;

      return [...this.filteredEmployees].sort((a, b) => {
        const aVal = a[this.sortConfig.key];
        const bVal = b[this.sortConfig.key];

        if (aVal < bVal) {
          return this.sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
          return this.sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    },
    departmentStats() {
      return this.employees.reduce((acc, employee) => {
        if (!acc[employee.department]) {
          acc[employee.department] = { total: 0, count: 0 };
        }
        acc[employee.department].total += employee.salary;
        acc[employee.department].count += 1;
        return acc;
      }, {});
    }
  },
  methods: {
    handleSort(key) {
      if (this.sortConfig.key === key) {
        this.sortConfig.direction = this.sortConfig.direction === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortConfig.key = key;
        this.sortConfig.direction = 'asc';
      }
    },
    getSortSymbol(key) {
      if (this.sortConfig.key === key) {
        return this.sortConfig.direction === 'asc' ? '↑' : '↓';
      }
      return '';
    }
  }
}
</script>

<style scoped>
.app {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.app-header {
  text-align: center;
  margin-bottom: 30px;
  background: linear-gradient(135deg, #42b883 0%, #347474 100%);
  color: white;
  padding: 30px;
  border-radius: 15px;
}

.app-header h1 {
  margin: 0;
  font-size: 2.5em;
}

.app-header p {
  margin: 10px 0 0 0;
  opacity: 0.9;
  font-size: 1.1em;
}

.search-container {
  margin: 20px 0;
  text-align: center;
}

.search-input {
  padding: 12px 20px;
  width: 400px;
  border: 2px solid #ddd;
  border-radius: 25px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s;
}

.search-input:focus {
  border-color: #42b883;
}

.results-count {
  margin-top: 10px;
  color: #666;
  font-size: 14px;
}

.table-container {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin: 20px 0;
  max-height: 600px;
  overflow-y: auto;
}

.employees-table {
  width: 100%;
  border-collapse: collapse;
}

.employees-table th {
  background: #f8f9fa;
  padding: 15px;
  text-align: left;
  font-weight: 600;
  border-bottom: 2px solid #e9ecef;
  position: sticky;
  top: 0;
}

.employees-table th.sortable {
  cursor: pointer;
  transition: background-color 0.3s;
}

.employees-table th.sortable:hover {
  background: #e9ecef;
}

.employees-table td {
  padding: 12px 15px;
  border-bottom: 1px solid #e9ecef;
}

.employees-table tr:hover {
  background: #f8f9fa;
}

.avatar-cell {
  font-size: 1.5em;
  text-align: center;
  width: 60px;
}

.name-cell {
  font-weight: 500;
}

.salary-cell {
  font-family: 'Courier New', monospace;
  font-weight: 600;
  color: #2ecc71;
}

.stats-section {
  margin-top: 40px;
  padding: 30px;
  background: #f8f9fa;
  border-radius: 15px;
}

.stats-section h2 {
  text-align: center;
  margin-bottom: 25px;
  color: #333;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stat-card h3 {
  margin: 0 0 15px 0;
  color: #42b883;
  border-bottom: 2px solid #f8f9fa;
  padding-bottom: 8px;
}

.stat-card p {
  margin: 8px 0;
  color: #666;
  font-size: 14px;
}
</style>
