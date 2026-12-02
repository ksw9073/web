// public 폴더의 파일 경로를 배포 주소(base)에 맞춰 돌려줍니다.
// 로컬에서는 '/', GitHub Pages에서는 '/web/'가 앞에 붙습니다.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
