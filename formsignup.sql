-- Database: formsignup

-- DROP DATABASE IF EXISTS formsignup;

CREATE DATABASE formsignup
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'English_South Africa.1252'
    LC_CTYPE = 'English_South Africa.1252'
    LOCALE_PROVIDER = 'libc'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;
	
create table members(
member_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
mname VARCHAR(200) not null,
surname VARCHAR(200) not null,
username varchar(200) not null,
);