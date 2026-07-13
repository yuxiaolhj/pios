import { PostgresDesignHandoffRepository } from './postgres-design-handoff.repository';

describe('PostgresDesignHandoffRepository protected brief writes', () => {
  it('passes original content and derived summary as separate parameters', async () => {
    const pool = {
      query: jest.fn().mockResolvedValue({
        rows: [
          {
            id: 'brief-1',
            designPackageId: 'pkg-1',
            originalContent: { customerText: '原文' },
            derivedSummary: '空间呈现建议',
            aiGenerated: true,
          },
        ],
      }),
      end: jest.fn(),
    };
    const repository = new PostgresDesignHandoffRepository(pool as never);
    const originalContent = {
      customerText: '原文',
      layout: { width: 800, height: 240 },
    };

    const result = await repository.createBrief({
      packageId: 'pkg-1',
      sourceVersionIds: ['frozen-version-1'],
      originalContent,
      derivedSummary: '空间呈现建议',
      actorId: 'actor-1',
    });

    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toContain('$3::jsonb');
    expect(params[2]).toBe(JSON.stringify(originalContent));
    expect(params[3]).toBe('空间呈现建议');
    expect(sql).toContain('ai_generated AS \\"aiGenerated\\"');
    expect(JSON.stringify(params[2])).not.toContain('ai_generated');
    expect(result.aiGenerated).toBe(true);
  });
});
