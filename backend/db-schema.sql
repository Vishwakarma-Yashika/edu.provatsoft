USE edu_provatsoft;

-- =========================================
-- UPDATE APPLICATIONS TABLE
-- =========================================

ALTER TABLE applications
ADD COLUMN applicant_name VARCHAR(255),

ADD COLUMN applicant_email VARCHAR(255),

ADD COLUMN phone VARCHAR(20),

ADD COLUMN marks_10 VARCHAR(20),

ADD COLUMN marks_12 VARCHAR(20),

ADD COLUMN address TEXT;

-- =========================================
-- SAMPLE UNIVERSITIES
-- =========================================

INSERT INTO universities
(university_name, location, description, rating)

VALUES

(
'Delhi Global University',
'New Delhi, India',
'Top ranked university focused on technology and innovation.',
4.7
),

(
'Kerala Institute of Technology',
'Kerala, India',
'Known for engineering and AI programs.',
4.5
),

(
'Mumbai Business School',
'Mumbai, India',
'Premier business and analytics institute.',
4.6
);

-- =========================================
-- ADD DOCUMENT PATHS + COURSE_NAME TO APPLICATIONS
-- =========================================

ALTER TABLE applications
	ADD COLUMN course_name VARCHAR(255) NULL AFTER university_id,
	ADD COLUMN marksheet_path VARCHAR(512) NULL AFTER academic_background,
	ADD COLUMN id_proof_path VARCHAR(512) NULL AFTER marksheet_path,
	ADD COLUMN photo_path VARCHAR(512) NULL AFTER id_proof_path;

-- =========================================
-- ADD FEES + AVAILABLE_COURSES TO UNIVERSITIES
-- available_courses uses MySQL JSON type to store structured lists
-- Run these statements against your `edu_provatsoft` database.
-- =========================================

ALTER TABLE universities
	ADD COLUMN fees VARCHAR(255) NULL AFTER description,
	ADD COLUMN available_courses JSON NULL AFTER fees;

-- Example: populate fees and courses for sample rows
UPDATE universities
SET fees = '₹1.8L / year',
	available_courses = JSON_ARRAY('B.Tech Computer Science', 'M.Sc Computer Science')
WHERE university_name = 'Delhi Global University';

UPDATE universities
SET fees = '₹2.2L / year',
	available_courses = JSON_ARRAY('MBA Business Analytics', 'M.Sc Data Analytics')
WHERE university_name = 'Kerala Institute of Technology';

UPDATE universities
SET fees = '₹2.5L / year',
	available_courses = JSON_ARRAY('M.Des', 'M.Sc AI & Data Science')
WHERE university_name = 'Mumbai Business School';

-- Notes:
-- 1) MySQL JSON requires MySQL 5.7+ (recommended 8.0+). If your MySQL version
--    does not support JSON, replace the `available_courses JSON` line with
--    `available_courses TEXT` and store a comma-separated string instead.
-- 2) After running these statements, restart the backend server if it caches
--    database metadata (usually not necessary) and reload the frontend.