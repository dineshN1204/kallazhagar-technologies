import { describe, it, expect, vi, beforeEach } from 'vitest';

let mockData: any = null;
let mockError: any = null;

const mockEq = vi.fn(() => chain);
const mockOrder = vi.fn(() => chain);
const mockSingle = vi.fn(() => ({ data: mockData, error: mockError }));

const chain = {
  eq: mockEq,
  order: mockOrder,
  single: mockSingle,
  then: (resolve: (v: { data: any; error: any }) => void) =>
    resolve({ data: mockData, error: mockError }),
};

const mockFrom = vi.fn((_table: string) => ({
  select: () => chain,
}));

vi.mock('./supabase/client', () => ({
  createClient: () => ({
    from: mockFrom,
  }),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('getPublishedServices', () => {
  it('returns published services ordered by display order', async () => {
    const rows = [
      { id: 's1', title: 'Web Design', slug: 'web-design', summary: 's', display_order: 1 },
      { id: 's2', title: 'Web Apps', slug: 'web-apps', summary: 's', display_order: 0 },
    ];
    mockData = rows;
    mockError = null;

    const { getPublishedServices } = await import('./data');
    const result = await getPublishedServices();

    expect(result.length).toBe(2);
    expect(result[0].title).toBe('Web Design');
    expect(mockFrom).toHaveBeenCalledWith('services');
  });

  it('returns empty array on error', async () => {
    mockData = null;
    mockError = new Error('db down');

    const { getPublishedServices } = await import('./data');
    const result = await getPublishedServices();

    expect(result).toEqual([]);
  });
});

describe('getServiceBySlug', () => {
  it('returns the published service for a slug', async () => {
    const row = { id: 's1', title: 'Web Design', slug: 'web-design', summary: 's' };
    mockData = row;
    mockError = null;

    const { getServiceBySlug } = await import('./data');
    const result = await getServiceBySlug('web-design');

    expect(result?.title).toBe('Web Design');
    expect(mockSingle).toHaveBeenCalled();
  });

  it('returns null when not found', async () => {
    mockData = null;
    mockError = new Error('not found');

    const { getServiceBySlug } = await import('./data');
    const result = await getServiceBySlug('nope');

    expect(result).toBeNull();
  });
});

describe('getPublishedProjects', () => {
  it('returns published projects', async () => {
    const rows = [{ id: 'p1', title: 'Proj', slug: 'proj', category: 'Cat', summary: 's' }];
    mockData = rows;
    mockError = null;

    const { getPublishedProjects } = await import('./data');
    const result = await getPublishedProjects();

    expect(result.length).toBe(1);
    expect(mockFrom).toHaveBeenCalledWith('portfolio_projects');
  });
});

describe('getProjectBySlug', () => {
  it('returns the published project for a slug', async () => {
    const row = { id: 'p1', title: 'Proj', slug: 'proj', category: 'Cat', summary: 's' };
    mockData = row;
    mockError = null;

    const { getProjectBySlug } = await import('./data');
    const result = await getProjectBySlug('proj');

    expect(result?.slug).toBe('proj');
  });
});

describe('getPublishedPosts', () => {
  it('returns published posts', async () => {
    const rows = [{ id: 'b1', title: 'Post', slug: 'post', excerpt: 'e' }];
    mockData = rows;
    mockError = null;

    const { getPublishedPosts } = await import('./data');
    const result = await getPublishedPosts();

    expect(result.length).toBe(1);
    expect(mockFrom).toHaveBeenCalledWith('blog_posts');
  });
});

describe('getPostBySlug', () => {
  it('returns the published post for a slug', async () => {
    const row = { id: 'b1', title: 'Post', slug: 'post', excerpt: 'e' };
    mockData = row;
    mockError = null;

    const { getPostBySlug } = await import('./data');
    const result = await getPostBySlug('post');

    expect(result?.title).toBe('Post');
  });
});
