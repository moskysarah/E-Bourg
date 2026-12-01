# 🏙️ E-BOURG | Smart Governance of Kinshasa

<p align="center">
  <img src="https://img.shields.io/badge/SMART_GOVERNANCE-7c3aed?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/KINSHASA-24_COMMUNES-22d3ee?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/SECURITY-ALERT_SYSTEM-red?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/DIGITAL_TRANSFORMATION-Urban_Innovation-a855f7?style=for-the-badge"/>
</p>

## 🌍 About E-Bourg

**E-Bourg** is a digital platform designed to modernize urban governance, administrative management and security monitoring across the 24 municipalities of Kinshasa, Democratic Republic of the Congo.

The platform aims to connect the Governor of Kinshasa, municipal administrations, neighborhoods and local authorities through a centralized digital ecosystem.

E-Bourg facilitates communication between administrative levels, incident reporting, security alerts, citizen complaints and real-time monitoring of urban challenges.

The goal is to create a smarter, safer, more organized and better-connected city.

---

## 🎯 Project Objectives

- Digitize the administration of Kinshasa's 24 municipalities.
- Centralize information from municipalities and neighborhoods.
- Improve communication between the Governor's office and local administrations.
- Monitor insecurity and emergency situations.
- Facilitate the reporting of incidents and urban problems.
- Improve coordination between municipal authorities and neighborhood leaders.
- Provide dashboards and statistics to support decision-making.
- Strengthen transparency and administrative accountability.

---

## 🏛️ Administrative Structure

E-Bourg is built around a hierarchical administrative organization.

```mermaid
flowchart TD
    A[Gouverneur de la ville de Kinshasa] --> B[Administration centrale / Administrateur]
    B --> C[24 Communes]
    C --> D[Bourgs rattachés aux communes]
    C --> E[Quartiers]
    E --> F[Chefs de quartier]
    F --> G[Signalements et alertes locales]
    G --> H[Administration communale]
    H --> A
```

### Administrative Roles

| Role | Responsibilities |
|---|---|
| Governor | Central supervision of the 24 municipalities |
| Central Administrator | Platform administration and coordination |
| Municipal Administrator | Management and supervision of a municipality |
| Bourg Manager | Management of a bourg linked to its municipality |
| Neighborhood Chief | Monitoring and management of a neighborhood |
| Security Services | Monitoring and handling security alerts |
| Citizens | Reporting incidents and urban problems |

---

## ✨ Core Features

### 🏛️ 1. Centralized Governance Dashboard

The Governor's dashboard provides a global overview of Kinshasa.

Features:

- Overview of all 24 municipalities.
- Municipal activity monitoring.
- Security alerts monitoring.
- Incident statistics.
- Urban problem tracking.
- Administrative reports.
- Interactive map of Kinshasa.
- Municipality performance indicators.

---

### 🗺️ 2. Municipality Management

Each municipality has its own dedicated administrative space.

Features:

- Municipality profile.
- Neighborhood management.
- Bourg management and association with its municipality.
- Administrative personnel management.
- Local reports.
- Incident tracking.
- Security situation monitoring.
- Municipality statistics.

---

### 🏘️ 3. Neighborhood Management

Each neighborhood is associated with a municipality and managed by its designated neighborhood chief.

Features:

- Neighborhood information.
- Identification of the neighborhood chief.
- Local population information, where authorized.
- Incident reporting.
- Security monitoring.
- Infrastructure problems reporting.
- Neighborhood activity dashboard.

---

### 🚨 4. Security Alert System

E-Bourg enables the reporting and monitoring of security incidents throughout Kinshasa.

Alert categories may include:

- Theft and robbery.
- Assaults.
- Suspicious activities.
- Burglary.
- Public disturbances.
- Fire incidents.
- Traffic accidents.
- Other emergencies.

Each alert may contain:

- Alert category.
- Description of the incident.
- Municipality.
- Neighborhood.
- Location or GPS coordinates.
- Date and time.
- Severity level.
- Status.
- Supporting evidence, when appropriate.

#### Alert Workflow

```mermaid
flowchart TD
    A[Incident Reported] --> B[Alert Created]
    B --> C[Local Verification]
    C --> D{Alert Valid?}
    D -->|Yes| E[Authorities Notified]
    D -->|No| F[Rejected / False Alert]
    E --> G[Intervention]
    G --> H[Incident Resolved]
    H --> I[Report Archived]
```

---

### 📢 5. Citizen Reporting

Citizens can report local problems through the platform.

Examples:

- Security incidents.
- Illegal dumping.
- Damaged roads.
- Street lighting problems.
- Flooding.
- Water-related problems.
- Public infrastructure damage.
- Other community concerns.

Reports are directed to the appropriate administrative level based on their location.

---

### 🔔 6. Notifications & Alerts

The platform provides notifications to the appropriate authorities.

Notifications may be triggered by:

- Critical security alerts.
- Emergency incidents.
- New citizen reports.
- Unresolved incidents.
- Municipal emergencies.
- Important administrative announcements.

---

### 📊 7. Statistics & Reporting

E-Bourg provides analytical tools to help authorities understand the situation across Kinshasa.

Examples:

- Number of alerts per municipality.
- Number of incidents per neighborhood.
- Security incident trends.
- Unresolved reports.
- Response times.
- Municipal activity statistics.
- Monthly and annual reports.

---

### 🗺️ 8. Interactive Map

The platform integrates geographical visualization to help authorities identify problem areas.

Features:

- Map of the 24 municipalities.
- Neighborhood visualization.
- Bourg locations.
- Incident locations.
- Security alert mapping.
- Risk zones.
- Incident density visualization.

---

## 🔐 User Roles & Access Control

E-Bourg uses role-based access control (RBAC) to ensure that users only access information and functionalities authorized for their responsibilities.

| User | Access |
|---|---|
| Governor | Global city dashboard and supervision |
| Central Administrator | Platform configuration and administration |
| Municipal Administrator | Management of their municipality |
| Bourg Manager | Management of their assigned bourg |
| Neighborhood Chief | Management of their assigned neighborhood |
| Security Agent | Authorized security alerts and incident management |
| Citizen | Reporting and tracking personal reports |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Citizens] --> B[E-Bourg Web / Mobile Platform]
    C[Neighborhood Chiefs] --> B
    D[Municipal Administrations] --> B
    E[Security Services] --> B
    B --> F[Backend API]
    F --> G[Authentication & RBAC]
    F --> H[Database]
    F --> I[Alert Management System]
    F --> J[Geolocation Services]
    H --> K[Governor Dashboard]
    I --> K
    J --> K
    K --> L[Decision Making & Coordination]
```

---

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| React / Next.js | Frontend |
| TypeScript | Type-safe development |
| Python / FastAPI or Node.js | Backend API |
| PostgreSQL | Relational database |
| PostGIS | Geographic data management |
| Leaflet / Mapbox | Interactive mapping |
| JWT | Authentication |
| RBAC | Access control |
| REST API | Communication between services |
| Git / GitHub | Version control |

---

## 🌐 Vision

E-Bourg aims to become a digital governance platform for the management, monitoring and coordination of Kinshasa's 24 municipalities.

By connecting municipal administrations, neighborhood chiefs, security services and citizens, the platform promotes a more responsive, transparent and data-driven administration.

**A connected city. A safer community. A smarter administration.**

---

## 👩‍💻 Project

**Developer:** Sarah Ngoya  
**Project:** E-Bourg – Smart Urban Governance  
**Location:** Kinshasa, Democratic Republic of the Congo

GitHub Repository: [E-Bourg](https://github.com/moskysarah/E-Bourg)

---

<p align="center">
  <b>Connecting communities. Strengthening governance. Building a smarter Kinshasa. 🇨🇩</b>
</p>
