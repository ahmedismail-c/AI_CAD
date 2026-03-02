// Main application logic
class DashboardApp {
    constructor() {
        this.branches = [];
        this.filteredBranches = [];
        this.activeFilter = 'all';
        this.charts = {
            branchCharts: [], // Store individual branch charts
            revenueChart: null,
            growthChart: null
        };
        this.init();
    }

    async init() {
        this.showLoading();
        await this.loadAllBranchData();
        this.setupEventListeners();
        this.render();
        this.hideLoading();
    }

    showLoading() {
        document.body.classList.add('loading');
    }

    hideLoading() {
        document.body.classList.remove('loading');
    }

    async loadAllBranchData() {
        const branchFiles = [
            'business-solutions',
            'digital-marketing',
            'media-production',
            'graphic-designs',
            'web-development',
            'cyber-security'
        ];

        try {
            const promises = branchFiles.map(file => 
                fetch(`data/${file}.json`).then(res => res.json())
            );
            
            this.branches = await Promise.all(promises);
            this.filteredBranches = [...this.branches];
        } catch (error) {
            console.error('Error loading branch data:', error);
            // Fallback to mock data if JSON fails
            this.loadMockData();
        }
    }

    loadMockData() {
        // Fallback mock data with proper number types
        this.branches = [
            {
                name: "Business Solutions",
                icon: "fa-briefcase",
                color: "#3b82f6",
                revenue: 2.4,
                growth: 14,
                quarterly: [64, 72, 85, 91],
                employees: 45,
                projects: 23
            },
            {
                name: "Digital Marketing",
                icon: "fa-chart-line",
                color: "#f97316",
                revenue: 1.8,
                growth: 21,
                quarterly: [58, 69, 82, 94],
                employees: 32,
                projects: 28
            },
            {
                name: "Media Production",
                icon: "fa-film",
                color: "#ec4899",
                revenue: 3.1,
                growth: 9,
                quarterly: [70, 75, 79, 88],
                employees: 38,
                projects: 15
            },
            {
                name: "Graphic Designs",
                icon: "fa-paint-brush",
                color: "#8b5cf6",
                revenue: 1.2,
                growth: 32,
                quarterly: [44, 62, 78, 95],
                employees: 28,
                projects: 42
            },
            {
                name: "Web Development",
                icon: "fa-code",
                color: "#10b981",
                revenue: 2.9,
                growth: 18,
                quarterly: [72, 78, 88, 97],
                employees: 52,
                projects: 31
            },
            {
                name: "Cyper-Security",
                icon: "fa-shield-alt",
                color: "#ef4444",
                revenue: 3.4,
                growth: 27,
                quarterly: [81, 85, 93, 102],
                employees: 41,
                projects: 19
            }
        ];
        this.filteredBranches = [...this.branches];
    }

    setupEventListeners() {
        // Refresh button
        document.getElementById('refreshData').addEventListener('click', () => {
            this.refreshData();
        });

        // Filter clicks (delegation)
        document.getElementById('branchFilter').addEventListener('click', (e) => {
            const filterTag = e.target.closest('.filter-tag');
            if (filterTag) {
                const filter = filterTag.dataset.filter;
                this.filterBranches(filter);
            }
        });
    }

    filterBranches(filter) {
        this.activeFilter = filter;
        
        if (filter === 'all') {
            this.filteredBranches = [...this.branches];
        } else {
            this.filteredBranches = this.branches.filter(b => 
                b.name.toLowerCase().includes(filter.toLowerCase())
            );
        }

        // Update active state in UI
        document.querySelectorAll('.filter-tag').forEach(tag => {
            tag.classList.toggle('active', tag.dataset.filter === filter);
        });

        // Re-render
        this.render();
    }

    // Helper method to destroy all charts
    destroyAllCharts() {
        // Destroy branch charts
        if (this.charts.branchCharts && this.charts.branchCharts.length > 0) {
            this.charts.branchCharts.forEach(chart => {
                if (chart) chart.destroy();
            });
            this.charts.branchCharts = [];
        }

        // Destroy revenue chart
        if (this.charts.revenueChart) {
            this.charts.revenueChart.destroy();
            this.charts.revenueChart = null;
        }

        // Destroy growth chart
        if (this.charts.growthChart) {
            this.charts.growthChart.destroy();
            this.charts.growthChart = null;
        }
    }

    render() {
        // Destroy all existing charts before re-rendering
        this.destroyAllCharts();
        
        this.renderFilterTags();
        this.renderKPIcards();
        this.renderChartGrid();
        this.renderDataTable();
        this.renderComparisonCharts();
    }

    renderFilterTags() {
        const filterContainer = document.getElementById('branchFilter');
        const allTags = ['all', ...this.branches.map(b => b.name)];
        
        filterContainer.innerHTML = allTags.map(tag => {
            const isActive = this.activeFilter === tag || (tag === 'all' && this.activeFilter === 'all');
            const displayName = tag === 'all' ? 'All Branches' : tag;
            const icon = tag === 'all' ? 'fa-diagram-project' : 
                        this.branches.find(b => b.name === tag)?.icon || 'fa-briefcase';
            
            return `
                <span class="filter-tag ${isActive ? 'active' : ''}" data-filter="${tag}">
                    <i class="fas ${icon}"></i> ${displayName}
                </span>
            `;
        }).join('');
    }

    renderKPIcards() {
        const kpiGrid = document.getElementById('kpiGrid');
        
        // Ensure we're working with numbers, not strings
        const totalRevenue = this.filteredBranches.reduce((sum, b) => {
            const revenue = typeof b.revenue === 'string' ? parseFloat(b.revenue) : b.revenue;
            return sum + (revenue || 0);
        }, 0);
        
        const avgGrowth = this.filteredBranches.reduce((sum, b) => {
            const growth = typeof b.growth === 'string' ? parseFloat(b.growth) : b.growth;
            return sum + (growth || 0);
        }, 0) / this.filteredBranches.length;
        
        const totalEmployees = this.filteredBranches.reduce((sum, b) => {
            const employees = typeof b.employees === 'string' ? parseInt(b.employees) : (b.employees || 0);
            return sum + employees;
        }, 0);
        
        const totalProjects = this.filteredBranches.reduce((sum, b) => {
            const projects = typeof b.projects === 'string' ? parseInt(b.projects) : (b.projects || 0);
            return sum + projects;
        }, 0);

        // Format numbers for display
        kpiGrid.innerHTML = `
            <div class="kpi-card">
                <div class="kpi-header">
                    <h4>Total Revenue</h4>
                    <i class="fas fa-dollar-sign"></i>
                </div>
                <div class="kpi-value">$${totalRevenue.toFixed(1)}M</div>
                <div class="kpi-trend"><span class="trend-up"><i class="fas fa-arrow-up"></i> +12%</span> vs last year</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-header">
                    <h4>Avg. Growth</h4>
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="kpi-value">${avgGrowth.toFixed(1)}%</div>
                <div class="kpi-trend"><span class="trend-up"><i class="fas fa-arrow-up"></i> +5%</span> vs last quarter</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-header">
                    <h4>Total Employees</h4>
                    <i class="fas fa-users"></i>
                </div>
                <div class="kpi-value">${totalEmployees}</div>
                <div class="kpi-trend">across ${this.filteredBranches.length} branches</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-header">
                    <h4>Active Projects</h4>
                    <i class="fas fa-rocket"></i>
                </div>
                <div class="kpi-value">${totalProjects}</div>
                <div class="kpi-trend"><span class="trend-up"><i class="fas fa-arrow-up"></i> +8</span> new this month</div>
            </div>
        `;
    }

    renderChartGrid() {
        const grid = document.getElementById('chartGrid');
        
        grid.innerHTML = this.filteredBranches.map((branch, index) => {
            const total = branch.quarterly.reduce((a, b) => a + b, 0);
            const avg = (total / 4).toFixed(1);
            
            // Ensure revenue is displayed properly
            const revenueDisplay = typeof branch.revenue === 'number' 
                ? branch.revenue.toFixed(1) 
                : branch.revenue;
            
            return `
                <div class="card" data-branch="${branch.name}">
                    <div class="card-header">
                        <h3>
                            <i class="fas ${branch.icon}" style="color: ${branch.color};"></i>
                            ${branch.name}
                        </h3>
                        <div class="badge-group">
                            <span class="badge primary">$${revenueDisplay}M</span>
                            <span class="badge ${branch.growth > 15 ? 'trend-up' : 'trend-down'}">
                                ${branch.growth}% growth
                            </span>
                        </div>
                    </div>
                    <div class="chart-area">
                        <canvas id="chart-${branch.name.replace(/\s+/g, '-').toLowerCase()}"></canvas>
                    </div>
                    <div class="meta-footer">
                        <span><i class="far fa-calendar-alt"></i> quarterly avg: ${avg}</span>
                        <div class="quarter-stats">
                            ${branch.quarterly.map((val, i) => `<span>Q${i+1}: ${val}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Initialize charts after DOM update
        setTimeout(() => this.initializeBranchCharts(), 100);
    }

    initializeBranchCharts() {
        this.filteredBranches.forEach(branch => {
            const canvasId = `chart-${branch.name.replace(/\s+/g, '-').toLowerCase()}`;
            const canvas = document.getElementById(canvasId);
            
            if (canvas) {
                const ctx = canvas.getContext('2d');
                
                // Create and store the chart
                const chart = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                        datasets: [{
                            data: branch.quarterly,
                            borderColor: branch.color,
                            backgroundColor: branch.color + '20',
                            tension: 0.3,
                            pointBackgroundColor: branch.color,
                            pointBorderColor: 'white',
                            pointBorderWidth: 2,
                            pointRadius: 4,
                            borderWidth: 3,
                            fill: true
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: {
                            y: {
                                beginAtZero: true,
                                grid: { color: '#e2e8f0' }
                            }
                        }
                    }
                });
                
                this.charts.branchCharts.push(chart);
            }
        });
    }

    renderDataTable() {
        const tbody = document.getElementById('tableBody');
        
        tbody.innerHTML = this.filteredBranches.map(branch => {
            const trend = branch.quarterly[3] - branch.quarterly[0];
            const trendClass = trend > 0 ? 'trend-up' : 'trend-down';
            const trendIcon = trend > 0 ? 'fa-arrow-up' : 'fa-arrow-down';
            
            // Format revenue for display
            const revenueDisplay = typeof branch.revenue === 'number' 
                ? branch.revenue.toFixed(1) 
                : branch.revenue;
            
            return `
                <tr>
                    <td><i class="fas ${branch.icon}" style="color: ${branch.color}; margin-right: 8px;"></i>${branch.name}</td>
                    <td><strong>$${revenueDisplay}M</strong></td>
                    <td><span class="${branch.growth > 15 ? 'trend-up' : 'trend-down'}">${branch.growth}%</span></td>
                    ${branch.quarterly.map(val => `<td>${val}</td>`).join('')}
                    <td><span class="trend-indicator ${trendClass}"><i class="fas ${trendIcon}"></i> ${trend > 0 ? '+' : ''}${trend}</span></td>
                </tr>
            `;
        }).join('');
    }

    renderComparisonCharts() {
        // Get canvas elements
        const revenueCanvas = document.getElementById('revenueComparisonChart');
        const growthCanvas = document.getElementById('growthComparisonChart');
        
        if (!revenueCanvas || !growthCanvas) return;
        
        // Get contexts
        const revenueCtx = revenueCanvas.getContext('2d');
        const growthCtx = growthCanvas.getContext('2d');
        
        // Ensure we're working with numbers
        const revenueData = this.filteredBranches.map(b => {
            return typeof b.revenue === 'string' ? parseFloat(b.revenue) : b.revenue;
        });
        
        const growthData = this.filteredBranches.map(b => {
            return typeof b.growth === 'string' ? parseFloat(b.growth) : b.growth;
        });

        // Create and store revenue comparison chart
        this.charts.revenueChart = new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: this.filteredBranches.map(b => b.name),
                datasets: [{
                    label: 'Revenue (Million $)',
                    data: revenueData,
                    backgroundColor: this.filteredBranches.map(b => b.color + '80'),
                    borderColor: this.filteredBranches.map(b => b.color),
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: 'Revenue by Branch' }
                }
            }
        });

        // Create and store growth comparison chart
        this.charts.growthChart = new Chart(growthCtx, {
            type: 'doughnut',
            data: {
                labels: this.filteredBranches.map(b => b.name),
                datasets: [{
                    data: growthData,
                    backgroundColor: this.filteredBranches.map(b => b.color),
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: { display: true, text: 'Growth Distribution' },
                    legend: { position: 'right' }
                }
            }
        });
    }

    refreshData() {
        this.showLoading();
        
        // Properly handle number conversion and avoid string issues
        this.branches = this.branches.map(branch => {
            // Parse current values to ensure they're numbers
            const currentRevenue = typeof branch.revenue === 'string' 
                ? parseFloat(branch.revenue) 
                : branch.revenue;
            
            const currentGrowth = typeof branch.growth === 'string' 
                ? parseFloat(branch.growth) 
                : branch.growth;
            
            // Generate new values (keep as numbers, not strings)
            return {
                ...branch,
                revenue: Number((currentRevenue * (0.95 + Math.random() * 0.1)).toFixed(1)),
                growth: Number(Math.min(50, currentGrowth + (Math.random() * 6 - 3)).toFixed(1)),
                quarterly: branch.quarterly.map(q => 
                    Math.max(20, Number((q + (Math.random() * 10 - 5)).toFixed(0)))
                )
            };
        });
        
        this.filteredBranches = [...this.branches];
        
        setTimeout(() => {
            this.render();
            this.hideLoading();
        }, 500);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DashboardApp();
});