import { describe, expect, test, vi } from 'vitest';
import {
	getAllNewestCommitDate,
	getNewestCommitDate,
	makeAPI as makeLiveGitAPI,
} from '../../src/utils/git';
import { makeAPI as makeInlineGitAPI } from '../../src/utils/gitInlined';
import { makeTestRepo, type ISODate } from '../git-utils';

describe('getNewestCommitDate', () => {
	const { commitAllChanges, getFilePath, writeFile } = makeTestRepo();

	test('returns the newest commit date', () => {
		const file = 'updated.md';
		const lastCommitDate = '2023-06-25';

		writeFile(file, 'content 0');
		commitAllChanges('add updated.md', '2023-06-21');
		writeFile(file, 'content 1');
		commitAllChanges('update updated.md', lastCommitDate);

		expectCommitDateToEqual(getNewestCommitDate(getFilePath(file)), lastCommitDate);
	});

	test('returns the newest commit date from the wrapped API', () => {
		const api = makeLiveGitAPI(getFilePath(''));

		const file = 'updated.md';
		const lastCommitDate = '2023-06-25';

		writeFile(file, 'content 0');
		commitAllChanges('add updated.md', '2023-06-21');
		writeFile(file, 'content 1');
		commitAllChanges('update updated.md', lastCommitDate);

		expectCommitDateToEqual(api.getNewestCommitDate(file), lastCommitDate);
	});

	test('returns the initial commit date for a file never updated', () => {
		const file = 'added.md';
		const commitDate = '2022-09-18';

		writeFile(file, 'content');
		commitAllChanges('add added.md', commitDate);

		expectCommitDateToEqual(getNewestCommitDate(getFilePath(file)), commitDate);
	});

	test('returns the newest commit date for a file with a name that contains a space', () => {
		const file = 'updated with space.md';
		const lastCommitDate = '2021-01-02';

		writeFile(file, 'content 0');
		commitAllChanges('add updated.md', '2021-01-01');
		writeFile(file, 'content 1');
		commitAllChanges('update updated.md', lastCommitDate);

		expectCommitDateToEqual(getNewestCommitDate(getFilePath(file)), lastCommitDate);
	});

	test('returns the newest commit date for a file updated the same day', () => {
		const file = 'updated-same-day.md';
		const lastCommitDate = '2023-06-25T14:22:35Z';

		writeFile(file, 'content 0');
		commitAllChanges('add updated.md', '2023-06-25T12:34:56Z');
		writeFile(file, 'content 1');
		commitAllChanges('update updated.md', lastCommitDate);

		expectCommitDateToEqual(getNewestCommitDate(getFilePath(file)), lastCommitDate);
	});

	test('returns the newest commit date for a file with a leading hyphen', () => {
		const file = '-draft.md';
		const commitDate = '2023-07-12';

		writeFile(file, 'content');
		commitAllChanges('add -draft.md', commitDate);

		expectCommitDateToEqual(getNewestCommitDate(getFilePath(file)), commitDate);
	});

	test('does not treat glob characters in file names as pathspec patterns', () => {
		const file = '[globbed].md';
		const commitDate = '2023-08-14';

		writeFile(file, 'content');
		commitAllChanges('add [globbed].md', commitDate);
		writeFile('g.md', 'content');
		commitAllChanges('add g.md', '2023-08-15');

		expectCommitDateToEqual(getNewestCommitDate(getFilePath(file)), commitDate);
	});

	test('throws when failing to retrieve the git history for a file', () => {
		expect(() => getNewestCommitDate(getFilePath('../not-a-starlight-test-repo/test.md'))).toThrow(
			/^Failed to retrieve the git history for file "[/\\:-\w ]+[/\\]test\.md"/
		);
	});

	test('throws when trying to get the history of a non-existing or untracked file', () => {
		const expectedError =
			/^Failed to validate the timestamp for file "[/\\:-\w ]+[/\\](?:unknown|untracked)\.md"$/;
		writeFile('untracked.md', 'content');

		expect(() => getNewestCommitDate(getFilePath('unknown.md'))).toThrow(expectedError);
		expect(() => getNewestCommitDate(getFilePath('untracked.md'))).toThrow(expectedError);
	});
});

describe('getAllNewestCommitDate', () => {
	const { commitAllChanges, getRepoPath, getFilePath, writeFile, writeFileTree } = makeTestRepo();

	test('returns the newest commit date', () => {
		writeFile('added.md', 'content');
		commitAllChanges('add added.md', '2022-09-18');

		writeFile('updated.md', 'content 0');
		commitAllChanges('add updated.md', '2023-06-21');
		writeFile('updated.md', 'content 1');
		commitAllChanges('update updated.md', '2023-06-25');

		writeFile('updated with space.md', 'content 0');
		commitAllChanges('add updated.md', '2021-01-01');
		writeFile('updated with space.md', 'content 1');
		commitAllChanges('update updated.md', '2021-01-02');

		writeFile('updated-same-day.md', 'content 0');
		commitAllChanges('add updated.md', '2023-06-25T12:34:56Z');
		writeFile('updated-same-day.md', 'content 1');
		commitAllChanges('update updated.md', '2023-06-25T14:22:35Z');

		writeFile('updated-non-ascii-ü-文档.md', 'content 0');
		commitAllChanges('add updated.md', '2020-03-14');
		writeFile('updated-non-ascii-ü-文档.md', 'content 1');
		commitAllChanges('update updated.md', '2020-03-15');

		writeFile('"quoted".md', 'content 0');
		commitAllChanges('add quoted.md', '2019-05-01');
		writeFile('"quoted".md', 'content 1');
		commitAllChanges('update quoted.md', '2019-05-02');

		const latestDates = new Map(getAllNewestCommitDate(getRepoPath(), getFilePath('')));

		const expectedDates = new Map<string, ISODate>([
			['added.md', '2022-09-18'],
			['updated.md', '2023-06-25'],
			['updated with space.md', '2021-01-02'],
			['updated-same-day.md', '2023-06-25T14:22:35Z'],
			['updated-non-ascii-ü-文档.md', '2020-03-15'],
			['"quoted".md', '2019-05-02'],
		]);

		for (const [file, date] of latestDates.entries()) {
			const expectedDate = expectedDates.get(file);
			expect.assert(expectedDate, `Unexpected tracked file: ${file}`);
			expectCommitDateToEqual(new Date(date), expectedDate);
		}

		for (const file of expectedDates.keys()) {
			const latestDate = latestDates.get(file);
			expect.assert(latestDate, `Missing tracked file: ${file}`);
		}
	});

	test('returns the newest commit date from inlined API', () => {
		const api = makeInlineGitAPI(getAllNewestCommitDate(getRepoPath(), getFilePath('')));

		const expectedDates = new Map<string, ISODate>([
			['added.md', '2022-09-18'],
			['updated.md', '2023-06-25'],
			['updated with space.md', '2021-01-02'],
			['updated-same-day.md', '2023-06-25T14:22:35Z'],
			['updated-non-ascii-ü-文档.md', '2020-03-15'],
		]);

		for (const [file, expectedDate] of expectedDates.entries()) {
			const latestDate = api.getNewestCommitDate(file);
			expectCommitDateToEqual(latestDate, expectedDate);
		}
	});

	test('does not treat glob characters in directory names as pathspec patterns', () => {
		writeFileTree({ '[docs]': { 'page.md': 'content' } });
		commitAllChanges('add [docs]/page.md', '2018-04-01');
		writeFile('d', 'content');
		commitAllChanges('add d', '2018-04-02');

		const latestDates = new Map(getAllNewestCommitDate(getRepoPath(), getFilePath('[docs]')));

		expect(latestDates.has('[docs]/page.md')).toBe(true);
		expect(latestDates.has('d')).toBe(false);
	});

	test('returns the newest commit date from inlined API regardless of the Unicode normalization form', () => {
		writeFile('composed-caf\u00e9.md', 'content');
		commitAllChanges('add composed-café.md', '2018-02-03');
		writeFile('decomposed-cafe\u0301.md', 'content');
		commitAllChanges('add decomposed-café.md', '2018-02-04');

		const api = makeInlineGitAPI(getAllNewestCommitDate(getRepoPath(), getFilePath('')));

		expectCommitDateToEqual(api.getNewestCommitDate('composed-cafe\u0301.md'), '2018-02-03');
		expectCommitDateToEqual(api.getNewestCommitDate('decomposed-caf\u00e9.md'), '2018-02-04');
	});

	// A backslash is a path separator on Windows and cannot be used in a file name.
	test.skipIf(process.platform === 'win32')(
		'keeps backslashes in file names on POSIX systems',
		() => {
			writeFile('back\\slash.md', 'content');
			commitAllChanges('add back\\slash.md', '2018-03-04');

			const api = makeInlineGitAPI(getAllNewestCommitDate(getRepoPath(), getFilePath('')));

			expectCommitDateToEqual(api.getNewestCommitDate('back\\slash.md'), '2018-03-04');
		}
	);

	test('returns an empty list when the git history for the directory cannot be retrieved', () => {
		expect(
			getAllNewestCommitDate(getRepoPath(), getFilePath('../not-a-starlight-test-repo'))
		).toStrictEqual([]);
	});
});

const expectCommitDateToEqual = vi.defineHelper(
	(commitDate: CommitDate, expectedDateStr: ISODate) => {
		const expectedDate = new Date(expectedDateStr);
		expect(commitDate).toStrictEqual(expectedDate);
	}
);

type CommitDate = ReturnType<typeof getNewestCommitDate>;
