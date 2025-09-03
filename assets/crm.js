// Custom CRM System JavaScript
class CRMSystem {
    constructor() {
        this.contacts = [
            {
                id: 1,
                name: 'Rajesh Kumar',
                email: 'rajesh@techcorp.com',
                company: 'TechCorp Solutions',
                status: 'hot',
                lastContact: '2 days ago',
                value: 450000,
                phone: '+91 98765 43210'
            },
            {
                id: 2,
                name: 'Priya Sharma',
                email: 'priya@innovate.in',
                company: 'InnovateTech',
                status: 'warm',
                lastContact: '1 week ago',
                value: 280000,
                phone: '+91 87654 32109'
            },
            {
                id: 3,
                name: 'Amit Singh',
                email: 'amit@digitalflow.co',
                company: 'Digital Flow',
                status: 'cold',
                lastContact: '3 days ago',
                value: 125000,
                phone: '+91 76543 21098'
            },
            {
                id: 4,
                name: 'Neha Patel',
                email: 'neha@smartsys.com',
                company: 'SmartSys Ltd',
                status: 'hot',
                lastContact: '1 day ago',
                value: 675000,
                phone: '+91 65432 10987'
            },
            {
                id: 5,
                name: 'Suresh Gupta',
                email: 'suresh@futuretech.in',
                company: 'Future Technologies',
                status: 'warm',
                lastContact: '5 days ago',
                value: 320000,
                phone: '+91 54321 09876'
            }
        ];
        
        this.tasks = [
            {
                id: 1,
                title: 'Follow up with TechCorp Solutions',
                assignee: 'You',
                dueDate: 'Today',
                priority: 'high',
                completed: false
            },
            {
                id: 2,
                title: 'Prepare proposal for InnovateTech',
                assignee: 'Sales Team',
                dueDate: 'Tomorrow',
                priority: 'medium',
                completed: false
            },
            {
                id: 3,
                title: 'Schedule demo for Digital Flow',
                assignee: 'You',
                dueDate: 'Today',
                priority: 'high',
                completed: false
            },
            {
                id: 4,
                title: 'Send contract to SmartSys Ltd',
                assignee: 'Legal Team',
                dueDate: '2 days',
                priority: 'medium',
                completed: true
            },
            {
                id: 5,
                title: 'Update CRM data for Q4 leads',
                assignee: 'Data Team',
                dueDate: 'This week',
                priority: 'low',
                completed: false
            }
        ];
        
        this.activities = [
            {
                type: 'call',
                icon: 'fas fa-phone',
                color: '#198754',
                text: 'Called Rajesh Kumar at TechCorp Solutions',
                time: '2 hours ago'
            },
            {
                type: 'email',
                icon: 'fas fa-envelope',
                color: '#0d6efd',
                text: 'Sent proposal to Priya Sharma',
                time: '4 hours ago'
            },
            {
                type: 'meeting',
                icon: 'fas fa-handshake',
                color: '#ffc107',
                text: 'Demo meeting with Amit Singh completed',
                time: '1 day ago'
            },
            {
                type: 'deal',
                icon: 'fas fa-dollar-sign',
                color: '#20c997',
                text: 'Deal with Neha Patel moved to negotiation',
                time: '1 day ago'
            },
            {
                type: 'task',
                icon: 'fas fa-check-circle',
                color: '#6f42c1',
                text: 'Contract sent to SmartSys Ltd',
                time: '2 days ago'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.loadContacts();
        this.loadTasks();
        this.loadActivities();
        this.animateCounters();
        this.setupEventListeners();
        this.startRealTimeUpdates();
    }
    
    loadContacts() {
        const tbody = document.getElementById('contactsTable');
        tbody.innerHTML = this.contacts.map(contact => `
            <tr onclick="showContactDetails(${contact.id})" style="cursor: pointer;">
                <td>
                    <div class="contact-info">
                        <div class="contact-avatar">
                            ${contact.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div class="contact-details">
                            <h6>${contact.name}</h6>
                            <small>${contact.email}</small>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="fw-semibold">${contact.company}</span>
                </td>
                <td>
                    <span class="status-badge badge bg-${this.getStatusColor(contact.status)}">
                        ${contact.status.charAt(0).toUpperCase() + contact.status.slice(1)} Lead
                    </span>
                </td>
                <td>
                    <span class="text-muted">${contact.lastContact}</span>
                </td>
                <td>
                    <span class="fw-bold text-success">₹${contact.value.toLocaleString()}</span>
                </td>
                <td>
                    <div class="btn-group btn-group-sm" role="group">
                        <button class="btn btn-outline-primary" onclick="event.stopPropagation(); callContact(${contact.id})" title="Call">
                            <i class="fas fa-phone"></i>
                        </button>
                        <button class="btn btn-outline-success" onclick="event.stopPropagation(); emailContact(${contact.id})" title="Email">
                            <i class="fas fa-envelope"></i>
                        </button>
                        <button class="btn btn-outline-info" onclick="event.stopPropagation(); editContact(${contact.id})" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
    
    loadTasks() {
        const tasksList = document.getElementById('tasksList');
        tasksList.innerHTML = this.tasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <input type="checkbox" class="form-check-input task-checkbox" 
                       ${task.completed ? 'checked' : ''} 
                       onchange="toggleTask(${task.id})">
                <div class="task-content">
                    <p class="task-title ${task.completed ? 'text-decoration-line-through text-muted' : ''}">${task.title}</p>
                    <div class="task-meta">
                        <span><i class="fas fa-user me-1"></i>${task.assignee}</span>
                        <span class="mx-2">•</span>
                        <span><i class="fas fa-calendar me-1"></i>Due ${task.dueDate}</span>
                    </div>
                </div>
                <div class="task-priority ${task.priority}" title="${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority"></div>
            </div>
        `).join('');
    }
    
    loadActivities() {
        const activityFeed = document.getElementById('activityFeed');
        activityFeed.innerHTML = this.activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon" style="background-color: ${activity.color};">
                    <i class="${activity.icon} text-white"></i>
                </div>
                <div class="activity-content">
                    <p class="activity-text">${activity.text}</p>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }
    
    getStatusColor(status) {
        switch(status) {
            case 'hot': return 'danger';
            case 'warm': return 'warning';
            case 'cold': return 'secondary';
            default: return 'primary';
        }
    }
    
    animateCounters() {
        const counters = document.querySelectorAll('.kpi-value[data-target]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 50);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                if (counter.textContent.includes('₹')) {
                    counter.textContent = '₹' + Math.floor(current).toLocaleString();
                } else if (counter.textContent.includes('%')) {
                    counter.textContent = Math.floor(current) + '%';
                } else {
                    counter.textContent = Math.floor(current).toLocaleString();
                }
            }, 50);
        });
    }
    
    setupEventListeners() {
        // Sidebar navigation
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                document.querySelectorAll('.sidebar-nav .nav-item').forEach(nav => {
                    nav.classList.remove('active');
                });
                
                item.classList.add('active');
                
                const section = item.getAttribute('href').substring(1);
                this.showNotification(`Switched to ${section} section`, 'info');
            });
        });
        
        // Pipeline stage interactions
        document.querySelectorAll('.pipeline-stage').forEach(stage => {
            stage.addEventListener('mouseenter', () => {
                stage.style.transform = 'translateX(5px)';
            });
            
            stage.addEventListener('mouseleave', () => {
                stage.style.transform = 'translateX(0)';
            });
        });
    }
    
    startRealTimeUpdates() {
        setInterval(() => {
            // Simulate real-time updates
            this.updateRandomKPI();
        }, 15000);
    }
    
    updateRandomKPI() {
        const kpiCards = document.querySelectorAll('.kpi-value[data-target]');
        if (kpiCards.length > 0) {
            const randomCard = kpiCards[Math.floor(Math.random() * kpiCards.length)];
            const currentTarget = parseInt(randomCard.getAttribute('data-target'));
            const variation = Math.floor(currentTarget * 0.02 * (Math.random() - 0.5));
            const newTarget = Math.max(0, currentTarget + variation);
            
            randomCard.setAttribute('data-target', newTarget);
            
            if (randomCard.textContent.includes('₹')) {
                randomCard.textContent = '₹' + newTarget.toLocaleString();
            } else if (randomCard.textContent.includes('%')) {
                randomCard.textContent = newTarget + '%';
            } else {
                randomCard.textContent = newTarget.toLocaleString();
            }
        }
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 80px; right: 20px; z-index: 9999; min-width: 300px; max-width: 400px;';
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'info' ? 'info-circle' : 'exclamation-triangle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 4000);
    }
}

// Global functions
function addNewContact() {
    crmSystem.showNotification('📝 New contact form would open - add lead details, company info, and initial notes', 'info');
}

function createTask() {
    crmSystem.showNotification('✅ Task creation modal would open - assign to team members with due dates', 'info');
}

function refreshContacts() {
    crmSystem.showNotification('🔄 Refreshing contact data...', 'info');
    setTimeout(() => {
        crmSystem.loadContacts();
        crmSystem.showNotification('✅ Contact data refreshed successfully!', 'success');
    }, 1500);
}

function showContactDetails(contactId) {
    const contact = crmSystem.contacts.find(c => c.id === contactId);
    crmSystem.showNotification(`👤 Opening detailed profile for ${contact.name} at ${contact.company}`, 'info');
}

function callContact(contactId) {
    const contact = crmSystem.contacts.find(c => c.id === contactId);
    crmSystem.showNotification(`📞 Initiating call to ${contact.name} at ${contact.phone}`, 'success');
}

function emailContact(contactId) {
    const contact = crmSystem.contacts.find(c => c.id === contactId);
    crmSystem.showNotification(`📧 Opening email composer for ${contact.email}`, 'info');
}

function editContact(contactId) {
    const contact = crmSystem.contacts.find(c => c.id === contactId);
    crmSystem.showNotification(`✏️ Opening edit form for ${contact.name}`, 'info');
}

function toggleTask(taskId) {
    const task = crmSystem.tasks.find(t => t.id === taskId);
    task.completed = !task.completed;
    crmSystem.loadTasks();
    
    const status = task.completed ? 'completed' : 'reopened';
    crmSystem.showNotification(`Task "${task.title}" ${status}`, task.completed ? 'success' : 'info');
}

function showStageDetails(stage) {
    const stageNames = {
        prospect: 'Prospects',
        qualified: 'Qualified Leads',
        proposal: 'Proposal Stage',
        negotiation: 'Negotiation',
        closed: 'Closed Won'
    };
    
    crmSystem.showNotification(`📊 Viewing detailed breakdown for ${stageNames[stage]} stage`, 'info');
}

// Initialize CRM System
let crmSystem;
document.addEventListener('DOMContentLoaded', function() {
    crmSystem = new CRMSystem();
    
    console.log('🏢 CRM System loaded successfully!');
    console.log('Features: Contact Management, Pipeline Tracking, Task Management');
    
    // Welcome message
    setTimeout(() => {
        crmSystem.showNotification('🎉 Welcome to your CRM Dashboard! Managing 847 contacts and ₹28.47L in pipeline value.', 'success');
    }, 2000);
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add click animations to KPI cards
    document.querySelectorAll('.kpi-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add progress bar animations for pipeline
    setTimeout(() => {
        document.querySelectorAll('.stage-progress').forEach((bar, index) => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, index * 200);
        });
    }, 1000);
    
    // Simulate real-time notifications
    setInterval(() => {
        const notifications = [
            'New lead added: ABC Technologies',
            'Deal moved to proposal: XYZ Corp',
            'Task completed: Follow up call',
            'Meeting scheduled: Demo for PQR Ltd',
            'Contract signed: LMN Solutions'
        ];
        
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        // Uncomment to show periodic notifications
        // crmSystem.showNotification(`🔔 ${randomNotification}`, 'info');
    }, 30000);
});
