# ER Diagram

```mermaid
erDiagram
    SCHOOL ||--o{ CLASSROOM : contains
    SCHOOL ||--o{ USER : manages
    SCHOOL ||--o{ ANNOUNCEMENT : broadcasts
    
    CLASSROOM ||--o{ STUDENT_PROFILE : "assigned to"
    
    USER ||--o| TEACHER_PROFILE : is
    USER ||--o| STUDENT_PROFILE : is
    
    SCHOOL {
        uuid id PK
        string name
        string code
        text address
        string contact_email
        string contact_phone
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }
    
    CLASSROOM {
        uuid id PK
        uuid school_id FK
        string name
        string grade
        string section
        int capacity
        timestamp created_at
    }
    
    USER {
        uuid id PK
        string email
        string password_hash
        string first_name
        string last_name
        string role
        uuid school_id FK
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }
    
    TEACHER_PROFILE {
        uuid id PK
        uuid user_id FK
        uuid school_id FK
        string department
        string qualification
        date joined_date
    }
    
    STUDENT_PROFILE {
        uuid id PK
        uuid user_id FK
        uuid school_id FK
        uuid classroom_id FK
        string enrollment_no
        date date_of_birth
        string guardian_name
        string guardian_phone
    }
    
    ANNOUNCEMENT {
        uuid id PK
        uuid school_id FK
        string title
        text content
        uuid author_id FK
        string target_role
        timestamp created_at
    }
```
