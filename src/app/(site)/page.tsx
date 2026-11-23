import Link from 'next/link';

import { Section } from '@/components/section';
import { PostList } from '@/features/blog';
import { getPosts } from '@/features/blog/server';
import { ProfileIntro } from '@/features/profile';
import { getProfile } from '@/features/profile/server';
import { WorkList } from '@/features/projects';
import { getFeaturedWork } from '@/features/projects/server';

const LATEST_POSTS = 3;

const allLink =
	'inline-flex items-center gap-1.5 text-small text-muted transition-colors duration-150 hover:text-strong';

const HomePage = async () => {
	const [work, posts] = await Promise.all([getFeaturedWork(), getPosts()]);

	return (
		<>
			<ProfileIntro profile={getProfile()} />

			<div className="mt-24 flex flex-col gap-14">
				<Section
					action={
						<Link className={allLink} href="/projects">
							All projects <span aria-hidden>→</span>
						</Link>
					}
					id="work"
					label="Selected work"
				>
					<WorkList items={work} />
				</Section>

				<Section
					action={
						posts.length > LATEST_POSTS ? (
							<Link className={allLink} href="/blog">
								All writing <span aria-hidden>→</span>
							</Link>
						) : undefined
					}
					id="writing"
					label="Writing"
				>
					{posts.length > 0 ? (
						<PostList posts={posts.slice(0, LATEST_POSTS)} />
					) : (
						<p className="text-muted text-small py-3">
							The first post is on its way.
						</p>
					)}
				</Section>
			</div>
		</>
	);
};

export default HomePage;
