CREATE TABLE movietbl (
    m_code NUMBER PRIMARY KEY,
    m_name VARCHAR2(100),
    m_director VARCHAR2(100),
    m_nation VARCHAR2(50),
    m_genre VARCHAR2(50),
    m_actor VARCHAR2(200),
    m_open VARCHAR2(20),
    m_synopsis VARCHAR2(2000),
    p_sysname VARCHAR2(200)
);

CREATE SEQUENCE seq_movie START WITH 1 INCREMENT BY 1;
