document.addEventListener('DOMContentLoaded', function () {
    fetch('data/large_mock_data.json')
        .then(res => res.json())
        .then(data => {
            // Chart 1: Business Solutions (Bar Chart)
            const ctx1 = document.getElementById('businessChart').getContext('2d');
            new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: data.business_solutions.map(item => item.month),
                    datasets: [
                        {
                            label: 'Revenue ($)',
                            data: data.business_solutions.map(item => item.revenue),
                            backgroundColor: 'rgba(54, 162, 235, 0.7)',
                            yAxisID: 'y'
                        },
                        {
                            label: 'Projects',
                            data: data.business_solutions.map(item => item.projects),
                            backgroundColor: 'rgba(255, 206, 86, 0.7)',
                            yAxisID: 'y1'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Monthly Business Solutions Performance' }
                    },
                    scales: {
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            title: {
                                display: true,
                                text: 'Revenue ($)'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            title: {
                                display: true,
                                text: 'Number of Projects'
                            },
                            grid: {
                                drawOnChartArea: false
                            }
                        }
                    }
                }
            });

            // Chart 2: Cyber Security (Line Chart)
            const ctx2 = document.getElementById('cyberChart').getContext('2d');
            new Chart(ctx2, {
                type: 'line',
                data: {
                    labels: Array.from({length: data.cyber_security.length}, (_, i) => `Week ${i + 1}`),
                    datasets: [
                        {
                            label: 'Threats Detected',
                            data: data.cyber_security.map(item => item.threats),
                            borderColor: 'rgba(255, 99, 132, 1)',
                            backgroundColor: 'rgba(255, 99, 132, 0.2)',
                            fill: true,
                            tension: 0.3,
                            yAxisID: 'y'
                        },
                        {
                            label: 'Security Scans',
                            data: data.cyber_security.map(item => item.scans),
                            borderColor: 'rgba(54, 162, 235, 1)',
                            backgroundColor: 'rgba(54, 162, 235, 0.2)',
                            fill: true,
                            tension: 0.3,
                            yAxisID: 'y1'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Cyber Security Metrics Over Time' }
                    },
                    scales: {
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            title: {
                                display: true,
                                text: 'Threats Detected'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            title: {
                                display: true,
                                text: 'Security Scans'
                            },
                            grid: {
                                drawOnChartArea: false
                            }
                        }
                    }
                }
            });

            // Chart 3: Digital Marketing (Bar Chart)
            const ctx3 = document.getElementById('digitalmarketing').getContext('2d');
            new Chart(ctx3, {
                type: 'bar',
                data: {
                    labels: Array.from({length: data.digital_marketing.length}, (_, i) => `Month ${i + 1}`),
                    datasets: [
                        {
                            label: 'Campaigns',
                            data: data.digital_marketing.map(item => item.campaigns),
                            backgroundColor: 'rgba(75, 192, 192, 0.7)'
                        },
                        {
                            label: 'Conversion Rate (%)',
                            data: data.digital_marketing.map(item => item.conversion),
                            backgroundColor: 'rgba(153, 102, 255, 0.7)'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Digital Marketing Performance' }
                    }
                }
            });

            // Chart 4: Media Production (Line Chart)
            const ctx4 = document.getElementById('mediaproduction').getContext('2d');
            new Chart(ctx4, {
                type: 'line',
                data: {
                    labels: Array.from({length: data.media_production.length}, (_, i) => `Month ${i + 1}`),
                    datasets: [
                        {
                            label: 'Videos Produced',
                            data: data.media_production.map(item => item.videos),
                            borderColor: 'rgba(153, 102, 255, 1)',
                            backgroundColor: 'rgba(153, 102, 255, 0.2)',
                            tension: 0.3
                        },
                        {
                            label: 'Client Reviews (Rating)',
                            data: data.media_production.map(item => item.reviews),
                            borderColor: 'rgba(255, 159, 64, 1)',
                            backgroundColor: 'rgba(255, 159, 64, 0.2)',
                            tension: 0.3
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Media Production Metrics' }
                    }
                }
            });

            // Chart 5: Graphic Designs (Polar Area)
            const ctx5 = document.getElementById('graphicdesigns').getContext('2d');
            
            // Aggregate data for better visualization
            const totalDesigns = data.graphic_designs.reduce((sum, item) => sum + item.designs, 0);
            const totalFeedback = data.graphic_designs.reduce((sum, item) => sum + item.feedback, 0);
            const totalRevisions = data.graphic_designs.reduce((sum, item) => sum + item.revisions, 0);
            
            new Chart(ctx5, {
                type: 'polarArea',
                data: {
                    labels: ['Total Designs', 'Feedback Score', 'Revisions'],
                    datasets: [{
                        data: [
                            totalDesigns,
                            totalFeedback / data.graphic_designs.length, // Average feedback
                            totalRevisions
                        ],
                        backgroundColor: [
                            'rgba(255, 99, 132, 0.7)',
                            'rgba(54, 162, 235, 0.7)',
                            'rgba(255, 206, 86, 0.7)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Graphic Design Summary' }
                    }
                }
            });

            // Chart 6: Web Development (Line Chart with multiple axes)
            const ctx6 = document.getElementById('webdevelopment').getContext('2d');
            new Chart(ctx6, {
                type: 'line',
                data: {
                    labels: Array.from({length: data.web_development.length}, (_, i) => `Month ${i + 1}`),
                    datasets: [
                        {
                            label: 'Websites Developed',
                            data: data.web_development.map(item => item.websites),
                            borderColor: 'rgba(54, 162, 235, 1)',
                            backgroundColor: 'rgba(54, 162, 235, 0.2)',
                            tension: 0.3,
                            yAxisID: 'y'
                        },
                        {
                            label: 'Git Commits',
                            data: data.web_development.map(item => item.commits),
                            borderColor: 'rgba(255, 99, 132, 1)',
                            backgroundColor: 'rgba(255, 99, 132, 0.2)',
                            tension: 0.3,
                            yAxisID: 'y1'
                        },
                        {
                            label: 'Bugs Fixed',
                            data: data.web_development.map(item => item.bugs),
                            borderColor: 'rgba(255, 206, 86, 1)',
                            backgroundColor: 'rgba(255, 206, 86, 0.2)',
                            tension: 0.3,
                            yAxisID: 'y1'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Web Development Activity' }
                    },
                    scales: {
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            title: {
                                display: true,
                                text: 'Number of Websites'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            title: {
                                display: true,
                                text: 'Commits / Bugs'
                            },
                            grid: {
                                drawOnChartArea: false
                            }
                        }
                    }
                }
            });
        })
        .catch(error => {
            console.error('Error loading data:', error);
            document.body.innerHTML += '<p style="color: red; padding: 20px;">Error loading chart data. Please check the console for details.</p>';
        });
});