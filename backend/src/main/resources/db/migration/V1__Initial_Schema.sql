-- ====== SCHOOL MANAGEMENT ======
CREATE TABLE schools (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name          VARCHAR(255) NOT NULL,
    code          VARCHAR(50) UNIQUE NOT NULL,
    address       TEXT,
    contact_email VARCHAR(255),
    contact_phone VARCHAR(20),
    is_active     BOOLEAN DEFAULT TRUE,
    created_at    TIMESTAMP DEFAULT NOW(),
    updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE classrooms (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id  UUID NOT NULL REFERENCES schools(id),
    name       VARCHAR(100) NOT NULL,
    grade      VARCHAR(20),
    section    VARCHAR(10),
    capacity   INT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE announcements (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id  UUID NOT NULL REFERENCES schools(id),
    title      VARCHAR(255) NOT NULL,
    content    TEXT NOT NULL,
    author_id  UUID NOT NULL,
    target_role VARCHAR(50), -- NULL = all roles
    created_at TIMESTAMP DEFAULT NOW()
);

-- ====== PERSONA MANAGEMENT ======
CREATE TABLE users (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name    VARCHAR(100) NOT NULL,
    last_name     VARCHAR(100) NOT NULL,
    role          VARCHAR(50) NOT NULL CHECK (role IN ('SUPER_ADMIN','ADMIN','TEACHER','STUDENT')),
    school_id     UUID REFERENCES schools(id), -- NULL for SUPER_ADMIN
    is_active     BOOLEAN DEFAULT TRUE,
    created_at    TIMESTAMP DEFAULT NOW(),
    updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE teacher_profiles (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID UNIQUE NOT NULL REFERENCES users(id),
    school_id     UUID NOT NULL REFERENCES schools(id),
    department    VARCHAR(100),
    qualification VARCHAR(255),
    joined_date   DATE
);

CREATE TABLE student_profiles (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID UNIQUE NOT NULL REFERENCES users(id),
    school_id     UUID NOT NULL REFERENCES schools(id),
    classroom_id  UUID REFERENCES classrooms(id),
    enrollment_no VARCHAR(50) UNIQUE,
    date_of_birth DATE,
    guardian_name VARCHAR(200),
    guardian_phone VARCHAR(20)
);
