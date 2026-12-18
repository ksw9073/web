import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { pageSeo } from '../data/seo';
import { site } from '../data/site';

// 없는 주소일 때 보여 주는 페이지. 푸터 대신 맨 아래에 카피라이트 한 줄만 둡니다.
export default function NotFound() {
	return (
		<Layout page="page-notfound" footer={false} title={pageSeo.notFound.title}>
			<section className="nf">
				<div className="wrap">
					<p className="nf-code" aria-hidden="true">
						404
					</p>
					<h1 className="nf-title">요청하신 페이지를 찾을 수 없어요</h1>
					<p className="nf-text">
						주소가 잘못 입력되었거나, 사라진 페이지일 수 있어요.
						<br />
						주소를 다시 한 번 확인해 주세요
					</p>
					<Link className="btn pri" to="/">
						홈으로
					</Link>
				</div>
			</section>
			<p className="nf-copy" lang="en">
				{site.copyright}
			</p>
		</Layout>
	);
}
