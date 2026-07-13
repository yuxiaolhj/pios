import { PostgresDesignHandoffRepository } from './postgres-design-handoff.repository';

describe('PostgresDesignHandoffRepository scoped reads', () => {
  it('scopes package reads by workspace and project', async () => {
    const pool = {
      query: jest.fn().mockResolvedValue({ rows: [] }),
      end: jest.fn(),
    };
    const repository = new PostgresDesignHandoffRepository(pool as never);

    await repository.getPackage({
      packageId: 'pkg-1',
      workspaceId: 'ws-1',
      projectId: 'project-1',
    });

    const [sql, params] = pool.query.mock.calls[0];
    expect(sql.toLowerCase()).toContain('workspace_id');
    expect(sql.toLowerCase()).toContain('project_id');
    expect(params).toEqual(['pkg-1', 'ws-1', 'project-1']);
  });

  it('inherits workspace and project scope for brief reads', async () => {
    const pool = {
      query: jest.fn().mockResolvedValue({ rows: [] }),
      end: jest.fn(),
    };
    const repository = new PostgresDesignHandoffRepository(pool as never);

    await repository.listBriefs({
      packageId: 'pkg-1',
      workspaceId: 'ws-1',
      projectId: 'project-1',
    });

    const [sql, params] = pool.query.mock.calls[0];
    expect(sql.toLowerCase()).toContain('inner join design_packages');
    expect(sql.toLowerCase()).toContain('p.workspace_id');
    expect(sql.toLowerCase()).toContain('p.project_id');
    expect(params).toEqual(['pkg-1', 'ws-1', 'project-1']);
  });
});
