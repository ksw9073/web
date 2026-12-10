import { site } from '../data/site';

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="wrap bar">
				<span lang="en">{site.copyright}</span>
				<span>{site.updated}</span>
			</div>
		</footer>
	);
}
