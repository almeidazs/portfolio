import { EmailComposer } from '@/components/email/email-composer';
import { getProfile } from '@/features/profile/server';
import { brandIcons } from '@/shared/brand-icons';
import { site } from '@/shared/site';

export const SiteFooter = () => {
	const profile = getProfile();
	return (
		<footer className="border-divider text-small mt-24 flex flex-col gap-4 border-t py-7 sm:flex-row sm:items-center sm:justify-between">
			<p className="text-label text-muted font-mono">
				© {site.copyrightYear} {profile.name}
			</p>
			<ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
				{profile.links.map((link) => {
					const icon = brandIcons[link.label];
					return (
						<li key={link.href}>
							<a
								aria-label={icon ? link.label : undefined}
								className="text-muted hover:text-strong -m-1.5 inline-flex rounded-md p-1.5 transition-colors duration-150"
								href={link.href}
								rel="me noopener noreferrer"
								target="_blank"
							>
								{icon ? (
									<svg
										aria-hidden
										className="size-3.5"
										fill="currentColor"
										viewBox="0 0 16 16"
									>
										<path d={icon} />
									</svg>
								) : (
									link.label
								)}
							</a>
						</li>
					);
				})}
				<li>
					<EmailComposer email={profile.email} />
				</li>
			</ul>
		</footer>
	);
};
