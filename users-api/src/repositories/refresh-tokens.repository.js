import { InMemoryRepository } from "./in-memory.repository.js";

export class RefreshTokensRepository extends InMemoryRepository {
  findByHash(tokenHash) {
    return this.findOne((token) => token.tokenHash === tokenHash);
  }

  async revokeWhere(predicate) {
    const tokens = await this.findAll();
    let count = 0;

    for (const token of tokens) {
      if (predicate(token) && !token.revokedAt) {
        await this.update(token.id, {
          revokedAt: new Date().toISOString(),
        });
        count++;
      }
    }

    return count;
  }

  revokeFamily(familyId) {
    return this.revokeWhere((token) => token.familyId === familyId);
  }

  revokeAllForUser(userId) {
    return this.revokeWhere((token) => token.userId === userId);
  }
}
