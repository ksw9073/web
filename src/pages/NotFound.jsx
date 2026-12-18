import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { pageSeo } from '../data/seo';
import { site } from '../data/site';

// 없는 주소일 때 보여 주는 페이지. 헤더와 푸터 없이 안내 영역을 화면 가운데에, 카피라이트는 맨 아래에 둡니다.
export default function NotFound() {
	return (
		<Layout page="page-notfound" header={false} footer={false} title={pageSeo.notFound.title}>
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
