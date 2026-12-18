import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { pageSeo } from '../data/seo';

export default function NotFound() {
	return (
		<Layout page="page-notfound" footer={false} title={pageSeo.notFound.title}>
			<section className="nf">
				<div className="wrap">
					<p className="nf-code" aria-hidden="true">
						404
					</p>
					<h1 className="nf-title">페이지를 찾을 수 없습니다</h1>
					<p className="nf-text">주소가 바뀌었거나 없는 페이지입니다.</p>
					<Link className="nf-link" to="/">
						홈으로 돌아가기 <span aria-hidden="true">→</span>
					</Link>
				</div>
			</section>
		</Layout>
	);
}
