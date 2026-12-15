-- c##move 로 접속한 뒤 이 파일을 열고 F5(스크립트 실행) 하세요.
-- 기존 movietbl 과 seq_movie 를 지우고 최종 데이터 8건을 다시 넣습니다.

BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE movietbl';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -942 THEN
      RAISE;
    END IF;
END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE seq_movie';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -2289 THEN
      RAISE;
    END IF;
END;
/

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

INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '기생충', '봉준호', '한국', '드라마', '송강호', '2019-05-30', '반지하 가족과 대저택 가족이 만나며 벌어지는 이야기.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '올드보이', '박찬욱', '한국', '스릴러', '최민식', '2003-11-21', '이유 없이 갇힌 사내가 가둔 사람을 찾아 나선다.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '괴물', '봉준호', '한국', '괴수', '송강호', '2006-07-27', '한강에 나타난 괴물과 가족을 지키려는 아버지.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '부산행', '연상호', '한국', '액션', '공유', '2016-07-20', '좀비가 퍼진 열차 안에서 부산으로 향하는 사람들.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '암살', '최동훈', '한국', '액션', '전지현', '2015-07-22', '일제강점기, 독립군이 친일파 암살을 준비한다.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '극한직업', '이병헌', '한국', '코미디', '류승룡', '2019-01-23', '범죄 조직을 잠입 수사하던 형사들이 치킨집을 운영한다.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '명량', '김한민', '한국', '사극', '최민식', '2014-07-30', '이순신 장군이 명량 해전에서 일본 수군과 맞선다.', NULL);
INSERT INTO movietbl VALUES (seq_movie.NEXTVAL, '국제시장', '윤제균', '한국', '드라마', '황정민', '2014-12-17', '부산 국제시장을 지키며 살아온 한 가장의 일생.', NULL);

COMMIT;

SELECT m_code, m_name, m_director FROM movietbl ORDER BY m_code;
