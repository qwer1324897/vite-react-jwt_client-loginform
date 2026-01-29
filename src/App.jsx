import './App.css'
import { useRef, useState } from 'react'

function App() {

  const [token, setToken] = useState("");

  const homepageIdRef = useRef(null);
  const passwordRef = useRef(null);

  /*=====================================================
    로그인 요청
  =======================================================*/
  const login = () => {
    const homepageId = homepageIdRef.current.value;
    const password = passwordRef.current.value;

    // const payload = {
    //   homepageId: homepageId,
    //   password: password
    // };

    const params = new URLSearchParams();
    params.append("homepageId", homepageId);
    params.append("password", password);
    
    fetch("http://localhost:9994/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      credentials: "include",
      body: params
    })
    // fetch("http://localhost:9994/api/auth/login", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload)
    // })
      .then(response => {
        if (!response.ok) throw new Error("에러");
        return response.json();
      })
      .then(data => {
        console.log("서버에서 가져온 데이터: ", data);
        /*=====================================================
          localStorage 란
           - 브라우저가 제공하는 클라이언트 측 영구 저장소
           - 저장 데이터는 문자열 데이터만. 최대 약 5MB
           - 사용 방법
            저장하기: localStorage.setItem("fruit", "apple");
            가져오기: localStorage.getItem("fruit");
           - 쿠키와의 차이점: 쿠키는 무조건 서버로 자동 전송.(storage 와 가장 큰 차이점) 쿠키는 최대용량 약 4kb
           - localStorage 는 자바스크립트로 접근이 가능하므로, 보안에 취약함
        =======================================================*/
        localStorage.setItem("accessToken", data.accessToken);
        setToken(data.accessToken)
      })
      .catch(error => console.log(error));
  }; // login 함수 끝

  // 이제 return이 App 함수 안에 정상적으로 포함됩니다.
  return (
    <div className="login-container">
      <h2>JWT 로그인 폼</h2>

      <form className="login-form">
        <input type="text" placeholder="아이디 입력" ref={homepageIdRef} />
        <input type="password" placeholder="비밀번호 입력" ref={passwordRef} />

        <button type="button" onClick={login}>로그인</button>
      </form>

    
      <div className="token-area">
        {/* 앞에 것이 true 면, 뒤의 것을 판단해야 하므로(and 연산자) 뒤에걸 보여줌. ! 붙이면, 앞에거가 false가 되니까 뒤에건 볼 필요도 없이 false 이므로 뒤에걸 안 보여줌 */}
        { token && ( 
        <div className="token-text">
          <b>Access Token</b><br />
          <span style={{ fontSize: '12px', color: '#888' }}>
            {token}
          </span>
        </div>
        )}
        <button type="button" className="logout-btn">로그아웃</button>
      </div>
    
    </div>
  );
} 

export default App;