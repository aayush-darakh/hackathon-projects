-- Create Students table
CREATE TABLE public.students (
    student_id BIGINT PRIMARY KEY NOT NULL,
    name VARCHAR(100) NOT NULL,
    contact_no BIGINT UNIQUE NOT NULL,
    email_id VARCHAR(100) UNIQUE NOT NULL,
    dob DATE NOT NULL,
    address VARCHAR(100) NOT NULL,
    course VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (public hostel management)
CREATE POLICY "Allow all operations on students" ON public.students
FOR ALL USING (true) WITH CHECK (true);

-- Create Activity_Log table
CREATE TABLE public.activity_log (
    log_id SERIAL PRIMARY KEY,
    action_type VARCHAR(20) NOT NULL,
    table_name VARCHAR(50) NOT NULL,
    record_id BIGINT NOT NULL,
    action_time TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations on activity_log
CREATE POLICY "Allow all operations on activity_log" ON public.activity_log
FOR ALL USING (true) WITH CHECK (true);

-- Create trigger function for INSERT
CREATE OR REPLACE FUNCTION log_student_insert()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.activity_log (action_type, table_name, record_id)
    VALUES ('INSERT', 'students', NEW.student_id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger function for UPDATE
CREATE OR REPLACE FUNCTION log_student_update()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.activity_log (action_type, table_name, record_id)
    VALUES ('UPDATE', 'students', NEW.student_id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger function for DELETE
CREATE OR REPLACE FUNCTION log_student_delete()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.activity_log (action_type, table_name, record_id)
    VALUES ('DELETE', 'students', OLD.student_id);
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
CREATE TRIGGER after_student_insert
AFTER INSERT ON public.students
FOR EACH ROW
EXECUTE FUNCTION log_student_insert();

CREATE TRIGGER after_student_update
AFTER UPDATE ON public.students
FOR EACH ROW
EXECUTE FUNCTION log_student_update();

CREATE TRIGGER after_student_delete
AFTER DELETE ON public.students
FOR EACH ROW
EXECUTE FUNCTION log_student_delete();

-- Insert initial data
INSERT INTO public.students (student_id, name, contact_no, email_id, dob, address, course) VALUES
(2024300034, 'Chinmay', 750608, 'chinmay@gmail.com', '2008-08-23', 'Thane', 'CE'),
(2024300035, 'Aayush', 843644, 'aayush@gmail.com', '2008-06-20', 'Sambhajinagar', 'CSE'),
(2024300037, 'Durvank', 965567, 'durvank@gmail.com', '2008-11-19', 'Kandivali', 'EXTC'),
(2024300030, 'Daivik', 846644, 'daivik@gmail.com', '2008-01-10', 'Kandivali', 'CSE'),
(2024300039, 'Pranav', 965560, 'pranav@gmail.com', '2008-11-19', 'Malad', 'EXTC');