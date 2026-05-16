-- Fix trigger functions by setting search_path
CREATE OR REPLACE FUNCTION log_student_insert()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.activity_log (action_type, table_name, record_id)
    VALUES ('INSERT', 'students', NEW.student_id);
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION log_student_update()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.activity_log (action_type, table_name, record_id)
    VALUES ('UPDATE', 'students', NEW.student_id);
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION log_student_delete()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.activity_log (action_type, table_name, record_id)
    VALUES ('DELETE', 'students', OLD.student_id);
    RETURN OLD;
END;
$$;